import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { ProductForm } from "@/components/admin/ProductForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { updateProduct } from "@/lib/actions/products";
import type { Brand, Category, Product, ProductImage } from "@/types/database";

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

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let product: Product | null = null;
  let imageUrls: string[] = [];
  let brands: Pick<Brand, "id" | "name">[] = [];
  let categories: Pick<Category, "id" | "name">[] = [];

  try {
    const supabase = createAdminClient();
    const [{ data }, { data: images }, options] = await Promise.all([
      supabase.from("products").select("*").eq("id", id).single(),
      supabase
        .from("product_images")
        .select("url")
        .eq("product_id", id)
        .order("position"),
      getFormOptions(),
    ]);
    product = data as Product | null;
    imageUrls = ((images ?? []) as Pick<ProductImage, "url">[]).map((img) => img.url);
    brands = options.brands;
    categories = options.categories;
  } catch {
    // not configured
  }

  if (!product) notFound();

  const updateAction = updateProduct.bind(null, id);

  return (
    <div>
      <PageHeader title="Edit Product" description={`Editing ${product.name}`} />
      <ProductForm
        action={updateAction}
        product={product}
        imageUrls={imageUrls}
        brands={brands}
        categories={categories}
      />
    </div>
  );
}
