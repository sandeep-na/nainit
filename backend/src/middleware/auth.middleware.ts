import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export interface AuthRequest extends Request {
  userId?: string;
}

import { getJwtSecret } from "../utils/sendToken.js";

/** Protects routes — requires `Authorization: Bearer <token>`. */
export async function protect(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized — please sign in." });
  }
  let decoded: { id: string };
  try {
    decoded = jwt.verify(header.split(" ")[1], getJwtSecret()) as { id: string };
  } catch {
    return res.status(401).json({ message: "Session expired — please sign in again." });
  }
  try {
    const user = await User.findById(decoded.id).select("_id");
    if (!user) return res.status(401).json({ message: "User no longer exists." });
    req.userId = user.id;
    next();
  } catch (error) { next(error); }
}

export async function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const user = await User.findById(req.userId).select("role");
    if (user?.role !== "admin") return res.status(403).json({ message: "Administrator access required." });
    next();
  } catch (error) { next(error); }
}
