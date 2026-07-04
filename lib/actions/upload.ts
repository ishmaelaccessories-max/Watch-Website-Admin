"use server";

import { v2 as cloudinary } from "cloudinary";
import { requireAdmin } from "@/lib/auth/admin";

export async function uploadImage(formData: FormData) {
  await requireAdmin();

  if (!process.env.CLOUDINARY_URL) {
    throw new Error("Cloudinary is not configured. Add CLOUDINARY_URL to .env.local.");
  }

  const file = formData.get("file");
  const folder = optionalString(formData.get("folder")) ?? "watch-admin";

  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Please select an image file.");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files are allowed.");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: "image",
  });

  return { url: result.secure_url };
}

function optionalString(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed || null;
}
