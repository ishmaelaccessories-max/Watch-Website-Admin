import crypto from "crypto";
import { redirect } from "next/navigation";
import { isAdminSessionValid } from "@/lib/auth/session";

function getAdminCredentials() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return null;
  return { email, password };
}

function secureEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const creds = getAdminCredentials();
  if (!creds) return false;
  return creds.email === email && secureEqual(creds.password, password);
}

export async function requireAdmin() {
  if (!(await isAdminSessionValid())) {
    redirect("/login");
  }
}
