"use client";

import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { SubmitButton } from "@/components/ui/SubmitButton";
import type { Product } from "@/types/database";

interface ReviewFormProps {
  action: (formData: FormData) => Promise<void>;
  products: Pick<Product, "id" | "name">[];
}

export function ReviewForm({ action, products }: ReviewFormProps) {
  return (
    <form action={action} className="w-full max-w-xl space-y-4 rounded-sm border-gold-hairline bg-surface p-4 sm:p-6">
      <div className="space-y-1.5">
        <label htmlFor="productId" className="block text-sm text-muted">
          Product
        </label>
        <select
          id="productId"
          name="productId"
          required
          className="w-full cursor-pointer rounded-sm border border-white/10 bg-surface px-4 py-2.5 text-sm focus:border-gold/50 focus:outline-none"
        >
          <option value="">Select a product</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
      </div>

      <Input label="Customer Name" name="customerName" required />

      <div className="space-y-1.5">
        <label htmlFor="rating" className="block text-sm text-muted">
          Rating
        </label>
        <select
          id="rating"
          name="rating"
          defaultValue="5"
          className="w-full cursor-pointer rounded-sm border border-white/10 bg-surface px-4 py-2.5 text-sm focus:border-gold/50 focus:outline-none"
        >
          {[5, 4, 3, 2, 1].map((value) => (
            <option key={value} value={value}>
              {value} star{value !== 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>

      <Textarea
        label="Comment"
        name="comment"
        rows={4}
        placeholder="Write the customer review..."
        required
      />

      <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
        <input type="checkbox" name="isApproved" defaultChecked className="cursor-pointer accent-gold" />
        Publish immediately on storefront
      </label>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <SubmitButton>Create Review</SubmitButton>
        <Link
          href="/reviews"
          className="inline-flex cursor-pointer items-center rounded-sm border border-white/10 px-5 py-2.5 text-sm text-muted hover:text-foreground"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
