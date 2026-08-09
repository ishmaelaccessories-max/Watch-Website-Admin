"use server";

import { requireAdmin } from "@/lib/auth/admin";
import { uploadImageToCloudinary } from "@/lib/upload/cloudinary";

export async function uploadImage(formData: FormData) {
  await requireAdmin();

  const file = formData.get("file");
  const folder = optionalString(formData.get("folder")) ?? "watch-admin";

  if (!(file instanceof File)) {
    throw new Error("Please select an image file.");
  }

  return uploadImageToCloudinary(file, folder);
}

function optionalString(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed || null;
}
