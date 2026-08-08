import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { ImageUpload } from "@/components/admin/ImageUpload";
import type { Category } from "@/types/database";

interface CategoryFormProps {
  action: (formData: FormData) => Promise<void>;
  category?: Category;
  submitLabel?: string;
}

export function CategoryForm({
  action,
  category,
  submitLabel = category ? "Save Changes" : "Create Category",
}: CategoryFormProps) {
  return (
    <form action={action} className="w-full max-w-xl space-y-4 rounded-sm border-gold-hairline bg-surface p-4 sm:p-6">
      <Input label="Name" name="name" defaultValue={category?.name ?? ""} required />
      <Input
        label="Slug"
        name="slug"
        defaultValue={category?.slug ?? ""}
        placeholder="auto-generated from name if empty"
      />
      <Textarea
        label="Description"
        name="description"
        defaultValue={category?.description ?? ""}
      />
      <ImageUpload
        name="image_url"
        label="Category image"
        folder="watch-admin/categories"
        defaultUrl={category?.image_url}
      />
      <Input
        label="Position"
        name="position"
        type="number"
        defaultValue={category?.position ?? 0}
      />
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <SubmitButton>{submitLabel}</SubmitButton>
        <Link
          href="/categories"
          className="inline-flex cursor-pointer items-center rounded-sm border border-white/10 px-5 py-2.5 text-sm text-muted hover:text-foreground"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
