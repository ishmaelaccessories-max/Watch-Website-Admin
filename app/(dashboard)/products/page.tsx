import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { adminConfig } from "@/lib/config";
import { formatPrice } from "@/lib/utils/format";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { ActionSubmit } from "@/components/ui/ActionSubmit";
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

      {products.length === 0 ? (
        <div className="rounded-sm border-gold-hairline bg-surface py-12 text-center text-muted">
          No products found.
        </div>
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            {products.map((p) => (
              <div key={p.id} className="rounded-sm border-gold-hairline bg-surface p-4">
                <a
                  href={`${adminConfig.storefrontUrl}/watches/${p.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-gold"
                >
                  {p.name}
                </a>
                <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted">Price</span>
                    <p>{formatPrice(p.price)}</p>
                  </div>
                  <div>
                    <span className="text-muted">Stock</span>
                    <p>{p.stock_quantity}</p>
                  </div>
                  <div>
                    <span className="text-muted">Brand</span>
                    <p>{p.brands?.name ?? "—"}</p>
                  </div>
                  <div>
                    <span className="text-muted">Category</span>
                    <p>{p.categories?.name ?? "—"}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3 text-xs">
                  <form action={toggleProductField.bind(null, p.id, "is_active", !p.is_active)}>
                    <ActionSubmit
                      pendingLabel="..."
                      className={p.is_active ? "text-green-400" : "text-muted"}
                    >
                      Active: {p.is_active ? "Yes" : "No"}
                    </ActionSubmit>
                  </form>
                  <form action={toggleProductField.bind(null, p.id, "is_featured", !p.is_featured)}>
                    <ActionSubmit
                      pendingLabel="..."
                      className={p.is_featured ? "text-gold" : "text-muted"}
                    >
                      Featured: {p.is_featured ? "Yes" : "No"}
                    </ActionSubmit>
                  </form>
                  <Link href={`/products/${p.id}/edit`} className="cursor-pointer text-gold hover:underline">
                    Edit
                  </Link>
                  <DeleteButton action={deleteProduct.bind(null, p.id)} />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-sm border-gold-hairline bg-surface md:block">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-muted">
                  <th className="px-4 py-3">Name</th>
                  <th className="hidden px-4 py-3 lg:table-cell">Brand</th>
                  <th className="hidden px-4 py-3 lg:table-cell">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Active</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Featured</th>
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
                    <td className="hidden px-4 py-3 text-muted lg:table-cell">{p.brands?.name ?? "—"}</td>
                    <td className="hidden px-4 py-3 text-muted lg:table-cell">{p.categories?.name ?? "—"}</td>
                    <td className="px-4 py-3">{formatPrice(p.price)}</td>
                    <td className="px-4 py-3">{p.stock_quantity}</td>
                    <td className="px-4 py-3">
                      <form action={toggleProductField.bind(null, p.id, "is_active", !p.is_active)}>
                        <ActionSubmit
                          pendingLabel="..."
                          className={p.is_active ? "text-green-400" : "text-muted"}
                        >
                          {p.is_active ? "Yes" : "No"}
                        </ActionSubmit>
                      </form>
                    </td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      <form action={toggleProductField.bind(null, p.id, "is_featured", !p.is_featured)}>
                        <ActionSubmit
                          pendingLabel="..."
                          className={p.is_featured ? "text-gold" : "text-muted"}
                        >
                          {p.is_featured ? "Yes" : "No"}
                        </ActionSubmit>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-4">
                        <Link href={`/products/${p.id}/edit`} className="cursor-pointer text-xs text-gold hover:underline">
                          Edit
                        </Link>
                        <DeleteButton action={deleteProduct.bind(null, p.id)} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
