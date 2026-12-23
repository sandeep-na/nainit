import { isPossiblePhoneNumber } from "libphonenumber-js";
import type { RegisterOptions } from "react-hook-form";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const rules = {
  name: {
    setValueAs: (value: string) => value.trim(),
    required: "Please enter your full name.",
    minLength: { value: 2, message: "Name must be 2+ characters." },
    maxLength: { value: 80, message: "Keep it under 80 characters." },
  } satisfies RegisterOptions,
  email: {
    setValueAs: (value: string) => value.trim(),
    required: "Enter your email address.",
    pattern: { value: EMAIL_RE, message: "Enter a valid email address." },
  } satisfies RegisterOptions,
  password: {
    required: "Enter your password.",
    minLength: { value: 6, message: "Minimum 6 characters." },
  } satisfies RegisterOptions,
  phone: {
    validate: (v: string) =>
      !v ||
      isPossiblePhoneNumber(v) ||
      "Enter a valid phone number for the selected country.",
  } satisfies RegisterOptions,
  link: {
    required: "Share a portfolio, GitHub or LinkedIn URL.",
    setValueAs: (value: string) => value.trim(),
    validate: (value: string) => {
      try {
        const url = new URL(value);
        return (
          (url.protocol === "https:" &&
            url.hostname.includes(".") &&
            !url.username &&
            !url.password) ||
          "Enter a valid https:// URL."
        );
      } catch {
        return "Enter a valid https:// URL.";
      }
    },
  } satisfies RegisterOptions,
  message: {
    setValueAs: (value: string) => value.trim(),
    required: "Tell us about your project.",
    minLength: {
      value: 10,
      message: "Tell us a little more (10+ characters).",
    },
    maxLength: { value: 2000, message: "Keep it under 2000 characters." },
  } satisfies RegisterOptions,
  coverNote: {
    setValueAs: (value: string) => value.trim(),
    maxLength: { value: 2000, message: "Keep it under 2000 characters." },
    validate: (v: string) =>
      !v || v.trim().length >= 20 || "Cover note should be 20+ characters.",
  } satisfies RegisterOptions,
  experience: {
    required: "Please select your experience.",
  } satisfies RegisterOptions,
};
