import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteCategory } from "@/lib/actions/categories";
import type { Category } from "@/types/database";

export default async function CategoriesPage() {
  let categories: Category[] = [];

  try {
    const supabase = createAdminClient();
    const { data } = await supabase.from("categories").select("*").order("position");
    categories = (data ?? []) as Category[];
  } catch {
    // not configured
  }

  return (
    <div>
      <PageHeader
        title="Categories"
        description="Manage product collections and categories."
        actionHref="/categories/new"
        actionLabel="Add Category"
      />

      {categories.length === 0 ? (
        <div className="rounded-sm border-gold-hairline bg-surface py-12 text-center text-muted">
          No categories found.
        </div>
      ) : (
        <>
          <div className="space-y-3 sm:hidden">
            {categories.map((c) => (
              <div key={c.id} className="rounded-sm border-gold-hairline bg-surface p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{c.name}</p>
                    <p className="mt-1 text-sm text-muted">{c.slug}</p>
                  </div>
                  <span className="text-xs text-muted">#{c.position}</span>
                </div>
                <div className="mt-3 flex gap-4 border-t border-white/10 pt-3">
                  <Link href={`/categories/${c.id}/edit`} className="text-xs text-gold hover:underline">
                    Edit
                  </Link>
                  <DeleteButton action={deleteCategory.bind(null, c.id)} />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-sm border-gold-hairline bg-surface sm:block">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-muted">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Position</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id} className="border-b border-white/5">
                    <td className="px-4 py-3 font-medium">{c.name}</td>
                    <td className="px-4 py-3 text-muted">{c.slug}</td>
                    <td className="px-4 py-3">{c.position}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-4">
                        <Link href={`/categories/${c.id}/edit`} className="text-xs text-gold hover:underline">
                          Edit
                        </Link>
                        <DeleteButton action={deleteCategory.bind(null, c.id)} />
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
