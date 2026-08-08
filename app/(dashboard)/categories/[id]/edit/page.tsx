import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { CategoryForm } from "@/components/admin/CategoryForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { updateCategory } from "@/lib/actions/categories";
import type { Category } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createAdminClient();

  const { data: category, error } = await supabase
    .from("categories")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load category: ${error.message}`);
  }

  if (!category) notFound();

  const updateAction = updateCategory.bind(null, id);

  return (
    <div>
      <PageHeader title="Edit Category" description={`Editing ${(category as Category).name}`} />
      <CategoryForm action={updateAction} category={category as Category} />
    </div>
  );
}
