"use server";

import { redirect } from "next/navigation";
import { verifyAdminCredentials } from "@/lib/auth/admin";
import { clearAdminSession, setAdminSession } from "@/lib/auth/session";

export async function loginAdmin(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || typeof password !== "string") {
    return { error: "Email and password are required." };
  }

  if (!verifyAdminCredentials(email, password)) {
    return { error: "Invalid email or password." };
  }

  await setAdminSession();
  redirect("/");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/login");
}
