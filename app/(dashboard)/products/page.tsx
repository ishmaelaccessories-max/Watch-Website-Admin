import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { adminConfig } from "@/lib/config";
import { formatPrice } from "@/lib/utils/format";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteProduct, toggleProductField } from "@/lib/actions/products";
import type { ProductWithRelations } from "@/types/database";

export default async function ProductsPage() {
  let products: ProductWithRelations[] = [];

  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("products")
      .select("*, brands(name), categories(name)")
      .order("created_at", { ascending: false });
    products = (data ?? []) as ProductWithRelations[];
  } catch {
    // not configured
  }

  return (
    <div>
      <PageHeader
        title="Products"
        description="Manage watches and inventory."
        actionHref="/products/new"
        actionLabel="Add Product"
      />

      <div className="overflow-x-auto rounded-sm border-gold-hairline bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-muted">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-white/5">
                <td className="px-4 py-3">
                  <a
                    href={`${adminConfig.storefrontUrl}/watches/${p.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-gold"
                  >
                    {p.name}
                  </a>
                </td>
                <td className="px-4 py-3 text-muted">{p.brands?.name ?? "—"}</td>
                <td className="px-4 py-3 text-muted">{p.categories?.name ?? "—"}</td>
                <td className="px-4 py-3">{formatPrice(p.price)}</td>
                <td className="px-4 py-3">{p.stock_quantity}</td>
                <td className="px-4 py-3">
                  <form action={toggleProductField.bind(null, p.id, "is_active", !p.is_active)}>
                    <button type="submit" className={p.is_active ? "text-green-400" : "text-muted"}>
                      {p.is_active ? "Yes" : "No"}
                    </button>
                  </form>
                </td>
                <td className="px-4 py-3">
                  <form action={toggleProductField.bind(null, p.id, "is_featured", !p.is_featured)}>
                    <button type="submit" className={p.is_featured ? "text-gold" : "text-muted"}>
                      {p.is_featured ? "Yes" : "No"}
                    </button>
                  </form>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link href={`/products/${p.id}/edit`} className="text-xs text-gold hover:underline">
                      Edit
                    </Link>
                    <DeleteButton action={deleteProduct.bind(null, p.id)} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 ? (
          <p className="py-12 text-center text-muted">No products found.</p>
        ) : null}
      </div>
    </div>
  );
}
