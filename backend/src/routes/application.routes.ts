import { Router } from "express";
import { body, param } from "express-validator";
import { listApplications, submitApplication, updateApplicationStatus } from "../controllers/application.controller.js";
import { validate } from "../middleware/error.middleware.js";
import { protect, requireAdmin } from "../middleware/auth.middleware.js";

import { emailField, phoneField } from "../utils/request-validation.js";

const router = Router();

router.post(
  "/",
  [
    body("jobSlug").isString().bail().trim().notEmpty().withMessage("Job reference is required"),
    body("jobTitle").isString().bail().trim().notEmpty().withMessage("Job title is required"),
    body("name").isString().bail().trim().isLength({ min: 2, max: 80 }).withMessage("Please enter your full name"),
    emailField(),
    phoneField(),
    body("link").isString().bail().trim().isURL({ require_protocol: true, protocols: ["https"], require_valid_protocol: true, disallow_auth: true }).withMessage("Share a valid URL starting with https://"),
    body("experience").isString().bail().trim().notEmpty().withMessage("Please select your experience"),
    body("coverNote").optional({ checkFalsy: true }).isString().bail().trim().isLength({ min: 20, max: 2000 }).withMessage("Cover note should be 20+ characters"),
  ],
  validate,
  submitApplication
);

// Hiring-team inbox (auth required)
router.get("/", protect, requireAdmin, listApplications);

router.patch("/:id", protect, requireAdmin,
  [param("id").isMongoId().withMessage("Invalid record ID"), body("status").isIn(["new", "shortlisted", "rejected", "hired"]).withMessage("Invalid status")],
  validate, updateApplicationStatus
);

export default router;
