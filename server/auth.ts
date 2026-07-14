import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const JWT_SECRET = process.env.SESSION_SECRET || "bloodlink-secret-key-change-in-production";
const SALT_ROUNDS = 10;

export interface AuthenticatedRequest extends Request {
  adminId?: string | number;
  adminUsername?: string;
}

export async function hashPassword(password: string): Promise<string> {  
  return bcrypt.hash(password, SALT_ROUNDS);  
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(adminId: string | number, username: string): string {
  return jwt.sign(
    { adminId, username },
    JWT_SECRET,  
    { expiresIn: "24h" }
  );
}

export function verifyToken(token: string): { adminId: string | number; username: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { adminId: string | number; username: string };
  } catch {
    return null;
  }
}   

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Authorization required" });
  }
  
  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  
  if (!decoded) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
  
  req.adminId = decoded.adminId;
  req.adminUsername = decoded.username;
  next();
}
