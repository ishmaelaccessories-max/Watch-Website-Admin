"use client";

import { useState } from "react";
import { uploadImage } from "@/lib/actions/upload";
import { cn } from "@/lib/utils/cn";

interface ProductImagesUploadProps {
  defaultUrls?: string[];
}

export function ProductImagesUpload({ defaultUrls = [] }: ProductImagesUploadProps) {
  const [urls, setUrls] = useState<string[]>(defaultUrls);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "watch-admin/products");

    try {
      const result = await uploadImage(formData);
      setUrls((prev) => [...prev, result.url]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeUrl = (index: number) => {
    setUrls((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm text-muted">Product images</label>

      {urls.map((url) => (
        <input key={url} type="hidden" name="image_urls" value={url} />
      ))}

      {urls.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {urls.map((url, index) => (
            <div key={url} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Product ${index + 1}`}
                className="h-24 w-24 rounded-sm border border-white/10 object-cover"
              />
              {index === 0 ? (
                <span className="absolute left-1 top-1 rounded bg-gold/90 px-1.5 py-0.5 text-[10px] text-background">
                  Primary
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => removeUrl(index)}
                className="absolute -right-2 -top-2 cursor-pointer rounded-full bg-red-500 px-2 py-0.5 text-xs text-white"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      ) : null}

      <label
        className={cn(
          "inline-flex cursor-pointer items-center rounded-sm border border-white/10 px-4 py-2 text-sm transition-colors hover:border-gold/50",
          uploading && "pointer-events-none opacity-50"
        )}
      >
        {uploading ? "Uploading..." : "Add image"}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          disabled={uploading}
          onChange={handleFileChange}
        />
      </label>

      <p className="text-xs text-muted">First image is used as the primary product photo.</p>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </div>
  );
}
