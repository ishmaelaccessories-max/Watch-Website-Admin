import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { ProductForm } from "@/components/admin/ProductForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { updateProduct } from "@/lib/actions/products";
import type { Brand, Category, Product, ProductImage } from "@/types/database";

export const dynamic = "force-dynamic";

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

  const supabase = createAdminClient();

  const { data: product, error: productError } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (productError) {
    throw new Error(`Failed to load product: ${productError.message}`);
  }

  if (!product) {
    notFound();
  }

  const [{ data: images }, options] = await Promise.all([
    supabase
      .from("product_images")
      .select("url")
      .eq("product_id", id)
      .order("position"),
    getFormOptions(),
  ]);

  const imageUrls = ((images ?? []) as Pick<ProductImage, "url">[]).map((img) => img.url);
  const updateAction = updateProduct.bind(null, id);
  const typedProduct = product as Product;

  return (
    <div>
      <PageHeader title="Edit Product" description={`Editing ${typedProduct.name}`} />
      <ProductForm
        action={updateAction}
        product={typedProduct}
        imageUrls={imageUrls}
        brands={options.brands}
        categories={options.categories}
      />
    </div>
  );
}
