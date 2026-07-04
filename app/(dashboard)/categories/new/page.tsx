import { CategoryForm } from "@/components/admin/CategoryForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { createCategory } from "@/lib/actions/categories";

export default function NewCategoryPage() {
  return (
    <div>
      <PageHeader title="Add Category" description="Create a new category for the storefront." />
      <CategoryForm action={createCategory} />
    </div>
  );
}
