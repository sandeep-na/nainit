import { body } from "express-validator";
import { isPossiblePhoneNumber } from "libphonenumber-js";

export const emailField = () => body("email").isString().bail().trim().isLength({ max: 254 }).isEmail().withMessage("Enter a valid email address").bail().toLowerCase();
export const phoneField = () => body("phone").optional({ values: "falsy" }).isString().bail().trim().custom(value => isPossiblePhoneNumber(value)).withMessage("Enter a valid international phone number");
