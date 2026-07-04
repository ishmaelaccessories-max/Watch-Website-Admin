import { createAdminClient } from "@/lib/supabase/admin";
import { ProductForm } from "@/components/admin/ProductForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { createProduct } from "@/lib/actions/products";
import type { Brand, Category } from "@/types/database";

async function getFormOptions() {
  const supabase = createAdminClient();
  const [{ data: brands }, { data: categories }] = await Promise.all([
    supabase.from("brands").select("id, name").order("name"),
    supabase.from("categories").select("id, name").order("position"),
  ]);

  return {
    brands: (brands ?? []) as Pick<Brand, "id" | "name">[],
    categories: (categories ?? []) as Pick<Category, "id" | "name">[],
  };
}

export default async function NewProductPage() {
  let brands: Pick<Brand, "id" | "name">[] = [];
  let categories: Pick<Category, "id" | "name">[] = [];

  try {
    const options = await getFormOptions();
    brands = options.brands;
    categories = options.categories;
  } catch {
    // not configured
  }

  return (
    <div>
      <PageHeader title="Add Product" description="Create a new watch listing." />
      <ProductForm action={createProduct} brands={brands} categories={categories} />
    </div>
  );
}
