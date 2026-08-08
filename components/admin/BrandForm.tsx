import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { ImageUpload } from "@/components/admin/ImageUpload";
import type { Brand } from "@/types/database";

interface BrandFormProps {
  action: (formData: FormData) => Promise<void>;
  brand?: Brand;
  submitLabel?: string;
}

export function BrandForm({
  action,
  brand,
  submitLabel = brand ? "Save Changes" : "Create Brand",
}: BrandFormProps) {
  return (
    <form action={action} className="w-full max-w-xl space-y-4 rounded-sm border-gold-hairline bg-surface p-4 sm:p-6">
      <Input label="Name" name="name" defaultValue={brand?.name ?? ""} required />
      <Input
        label="Slug"
        name="slug"
        defaultValue={brand?.slug ?? ""}
        placeholder="auto-generated from name if empty"
      />
      <Textarea
        label="Description"
        name="description"
        defaultValue={brand?.description ?? ""}
      />
      <ImageUpload
        name="logo_url"
        label="Brand logo"
        folder="watch-admin/brands"
        defaultUrl={brand?.logo_url}
      />
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <SubmitButton>{submitLabel}</SubmitButton>
        <Link
          href="/brands"
          className="inline-flex cursor-pointer items-center rounded-sm border border-white/10 px-5 py-2.5 text-sm text-muted hover:text-foreground"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
