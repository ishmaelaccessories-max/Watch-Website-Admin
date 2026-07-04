import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteBrand } from "@/lib/actions/brands";
import type { Brand } from "@/types/database";

export default async function BrandsPage() {
  let brands: Brand[] = [];

  try {
    const supabase = createAdminClient();
    const { data } = await supabase.from("brands").select("*").order("name");
    brands = (data ?? []) as Brand[];
  } catch {
    // not configured
  }

  return (
    <div>
      <PageHeader
        title="Brands"
        description="Manage watch brands for the storefront."
        actionHref="/brands/new"
        actionLabel="Add Brand"
      />

      {brands.length === 0 ? (
        <div className="rounded-sm border-gold-hairline bg-surface py-12 text-center text-muted">
          No brands found.
        </div>
      ) : (
        <>
          <div className="space-y-3 sm:hidden">
            {brands.map((b) => (
              <div key={b.id} className="rounded-sm border-gold-hairline bg-surface p-4">
                <p className="font-medium">{b.name}</p>
                <p className="mt-1 text-sm text-muted">{b.slug}</p>
                <div className="mt-3 flex gap-4 border-t border-white/10 pt-3">
                  <Link href={`/brands/${b.id}/edit`} className="text-xs text-gold hover:underline">
                    Edit
                  </Link>
                  <DeleteButton action={deleteBrand.bind(null, b.id)} />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-sm border-gold-hairline bg-surface sm:block">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-muted">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {brands.map((b) => (
                  <tr key={b.id} className="border-b border-white/5">
                    <td className="px-4 py-3 font-medium">{b.name}</td>
                    <td className="px-4 py-3 text-muted">{b.slug}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-4">
                        <Link href={`/brands/${b.id}/edit`} className="text-xs text-gold hover:underline">
                          Edit
                        </Link>
                        <DeleteButton action={deleteBrand.bind(null, b.id)} />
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
