import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import app from "../src/app.js";
import { User } from "../src/models/User.js";
import { Contact } from "../src/models/Contact.js";
import { Application } from "../src/models/Application.js";

// A fresh database is created and removed; application databases are never selected.
test("MongoDB persists submissions, authenticates admins, and saves status changes", async () => {
  process.env.JWT_SECRET = "integration-test-secret-at-least-32-characters";
  const dbName = `nainit_test_${randomUUID().replaceAll("-", "").slice(0, 24)}`;
  await mongoose.connect(process.env.TEST_MONGO_URI || "mongodb://127.0.0.1:27017", { dbName, serverSelectionTimeoutMS: 5000 });
  const server = app.listen(0, "127.0.0.1");
  try {
    await new Promise<void>(resolve => server.once("listening", resolve));
    const address = server.address();
    assert(address && typeof address !== "string");
    const base = `http://127.0.0.1:${address.port}/api`;
    const post = (path: string, data: object) => fetch(base + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    await User.create({ name: "Test Admin", email: "first.last+admin@gmail.com", password: "integration-password", role: "admin" });
    const login = await post("/auth/login", { email: "First.Last+admin@gmail.com", password: "integration-password" });
    assert.equal(login.status, 200);
    const { token } = await login.json();
    const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
    assert.equal((await fetch(base + "/auth/me", { headers })).status, 200);
    const contact = { name: "Test visitor", email: "first.last+project@gmail.com", company: "Test company", message: "Please help us build a new website." };
    assert.equal((await post("/contact", contact)).status, 201);
    const call = await post("/contact/schedule", { ...contact, phone: "+442079460958", preferredDate: "2099-01-01", preferredTime: "10:00", timeZone: "UTC", service: "Web development" });
    assert.equal(call.status, 201);
    const { id } = await call.json();
    const update = await fetch(base + `/contact/${id}`, { method: "PATCH", headers, body: JSON.stringify({ status: "replied" }) });
    assert.equal(update.status, 200);
    assert.equal((await Contact.findById(id))?.status, "replied");
    assert.equal((await Contact.findById(id))?.callRequest.phone, "+442079460958");
    const application = await post("/applications", { name: contact.name, email: contact.email, phone: "+442079460958", jobSlug: "frontend-engineer", jobTitle: "Frontend Engineer", link: "https://example.com/portfolio", experience: "2–4 years" });
    assert.equal(application.status, 201);
    const applicationId = (await application.json()).id;
    assert.equal((await fetch(base + `/applications/${applicationId}`, { method: "PATCH", headers, body: JSON.stringify({ status: "shortlisted" }) })).status, 200);
    assert.equal((await Application.findById(applicationId))?.status, "shortlisted");
    assert.equal((await (await fetch(base + "/contact", { headers })).json()).data.length, 2);
    assert.equal((await (await fetch(base + "/applications", { headers })).json()).data.length, 1);
  } finally {
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    assert.equal(mongoose.connection.name, dbName);
    try { await mongoose.connection.dropDatabase(); }
    finally { await mongoose.disconnect(); }
  }
});
