import jwt from "jsonwebtoken";

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32 || ["replace-with-a-long-random-string", "dev-secret-change-me"].includes(secret)) {
    throw new Error("JWT_SECRET must be a unique secret of at least 32 characters.");
  }
  return secret;
}
const JWT_EXPIRES = process.env.JWT_EXPIRES ?? "7d";

export function signToken(userId: string): string {
  return jwt.sign({ id: userId }, getJwtSecret(), { expiresIn: JWT_EXPIRES } as jwt.SignOptions);
}
