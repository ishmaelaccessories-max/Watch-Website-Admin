import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { CategoryForm } from "@/components/admin/CategoryForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { updateCategory } from "@/lib/actions/categories";
import type { Category } from "@/types/database";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let category: Category | null = null;

  try {
    const supabase = createAdminClient();
    const { data } = await supabase.from("categories").select("*").eq("id", id).single();
    category = data as Category | null;
  } catch {
    // not configured
  }

  if (!category) notFound();

  const updateAction = updateCategory.bind(null, id);

  return (
    <div>
      <PageHeader title="Edit Category" description={`Editing ${category.name}`} />
      <CategoryForm action={updateAction} category={category} />
    </div>
  );
}
