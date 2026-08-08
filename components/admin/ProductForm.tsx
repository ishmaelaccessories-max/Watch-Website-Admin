import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { ProductImagesUpload } from "@/components/admin/ProductImagesUpload";
import type { Brand, Category, Product } from "@/types/database";

interface ProductFormProps {
  action: (formData: FormData) => Promise<void>;
  product?: Product;
  imageUrls?: string[];
  brands: Pick<Brand, "id" | "name">[];
  categories: Pick<Category, "id" | "name">[];
  submitLabel?: string;
}

export function ProductForm({
  action,
  product,
  imageUrls = [],
  brands,
  categories,
  submitLabel = product ? "Save Changes" : "Create Product",
}: ProductFormProps) {
  return (
    <form action={action} className="w-full max-w-3xl space-y-6 rounded-sm border-gold-hairline bg-surface p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Name" name="name" defaultValue={product?.name ?? ""} required />
        <Input
          label="Slug"
          name="slug"
          defaultValue={product?.slug ?? ""}
          placeholder="auto-generated from name if empty"
        />
      </div>

      <Textarea
        label="Description"
        name="description"
        defaultValue={product?.description ?? ""}
      />

      <ProductImagesUpload defaultUrls={imageUrls} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Price"
          name="price"
          type="number"
          step="0.01"
          min="0"
          defaultValue={product?.price ?? ""}
          required
        />
        <Input
          label="Compare at Price"
          name="compare_at_price"
          type="number"
          step="0.01"
          min="0"
          defaultValue={product?.compare_at_price ?? ""}
        />
        <Input
          label="Stock"
          name="stock_quantity"
          type="number"
          min="0"
          defaultValue={product?.stock_quantity ?? 0}
          required
        />
        <Input label="SKU" name="sku" defaultValue={product?.sku ?? ""} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Brand" name="brand_id" defaultValue={product?.brand_id ?? ""}>
          <option value="">No brand</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </Select>
        <Select label="Category" name="category_id" defaultValue={product?.category_id ?? ""}>
          <option value="">No category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <Select label="Gender" name="gender" defaultValue={product?.gender ?? ""}>
          <option value="">Not specified</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="unisex">Unisex</option>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Movement" name="movement" defaultValue={product?.movement ?? ""} />
        <Input
          label="Case Size (mm)"
          name="case_size_mm"
          type="number"
          step="0.1"
          min="0"
          defaultValue={product?.case_size_mm ?? ""}
        />
        <Input label="Case Material" name="case_material" defaultValue={product?.case_material ?? ""} />
        <Input label="Strap Material" name="strap_material" defaultValue={product?.strap_material ?? ""} />
        <Input label="Dial Color" name="dial_color" defaultValue={product?.dial_color ?? ""} />
        <Input label="Water Resistance" name="water_resistance" defaultValue={product?.water_resistance ?? ""} />
        <Input
          label="Warranty (days)"
          name="warranty_days"
          type="number"
          min="0"
          defaultValue={product?.warranty_days ?? ""}
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="is_active"
            defaultChecked={product?.is_active ?? true}
            className="cursor-pointer rounded border-white/20"
          />
          Active
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="is_featured"
            defaultChecked={product?.is_featured ?? false}
            className="cursor-pointer rounded border-white/20"
          />
          Featured
        </label>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <SubmitButton>{submitLabel}</SubmitButton>
        <Link
          href="/products"
          className="inline-flex cursor-pointer items-center rounded-sm border border-white/10 px-5 py-2.5 text-sm text-muted hover:text-foreground"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
