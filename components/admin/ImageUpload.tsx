"use client";

import { useState } from "react";
import { uploadImage } from "@/lib/actions/upload";
import { cn } from "@/lib/utils/cn";

interface ImageUploadProps {
  name: string;
  label: string;
  folder: string;
  defaultUrl?: string | null;
}

export function ImageUpload({ name, label, folder, defaultUrl = "" }: ImageUploadProps) {
  const [url, setUrl] = useState(defaultUrl ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    try {
      const result = await uploadImage(formData);
      setUrl(result.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm text-muted">{label}</label>
      <input type="hidden" name={name} value={url} />

      {url ? (
        <div className="relative inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="Preview"
            className="h-28 w-28 rounded-sm border border-white/10 object-cover"
          />
          <button
            type="button"
            onClick={() => setUrl("")}
            className="absolute -right-2 -top-2 cursor-pointer rounded-full bg-red-500 px-2 py-0.5 text-xs text-white"
          >
            ×
          </button>
        </div>
      ) : null}

      <label
        className={cn(
          "inline-flex cursor-pointer items-center rounded-sm border border-white/10 px-4 py-2 text-sm transition-colors hover:border-gold/50",
          uploading && "pointer-events-none opacity-50"
        )}
      >
        {uploading ? "Uploading..." : url ? "Replace image" : "Upload image"}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          disabled={uploading}
          onChange={handleFileChange}
        />
      </label>

      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </div>
  );
}
