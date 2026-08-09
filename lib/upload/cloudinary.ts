import { v2 as cloudinary } from "cloudinary";
import {
  MAX_IMAGE_UPLOAD_BYTES,
  MAX_IMAGE_UPLOAD_ERROR,
} from "@/lib/utils/upload-limits";

export async function uploadImageToCloudinary(file: File, folder: string) {
  if (!process.env.CLOUDINARY_URL) {
    throw new Error("Cloudinary is not configured. Add CLOUDINARY_URL to .env.local.");
  }

  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Please select an image file.");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files are allowed.");
  }

  if (file.size > MAX_IMAGE_UPLOAD_BYTES) {
    throw new Error(MAX_IMAGE_UPLOAD_ERROR);
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: "image",
  });

  return { url: result.secure_url as string };
}
