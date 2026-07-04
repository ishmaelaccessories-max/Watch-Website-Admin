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

      <div className="overflow-x-auto rounded-sm border-gold-hairline bg-surface">
        <table className="w-full text-sm">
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
        {categories.length === 0 ? (
          <p className="py-12 text-center text-muted">No categories found.</p>
        ) : null}
      </div>
    </div>
  );
}
