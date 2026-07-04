"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { rethrowSupabaseError } from "@/lib/supabase/errors";
import { requireAdmin } from "@/lib/auth/admin";
import { parseProductForm, parseProductImageUrls } from "@/lib/utils/form";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function syncProductImages(productId: string, imageUrls: string[]) {
  const supabase = createAdminClient();

  const { error: deleteError } = await supabase
    .from("product_images")
    .delete()
    .eq("product_id", productId);

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  if (imageUrls.length === 0) return;

  const { error: insertError } = await supabase.from("product_images").insert(
    imageUrls.map((url, index) => ({
      product_id: productId,
      url,
      position: index,
      is_primary: index === 0,
    }))
  );

  if (insertError) {
    throw new Error(insertError.message);
  }
}

export async function createProduct(formData: FormData) {
  await requireAdmin();

  try {
    const data = parseProductForm(formData);
    const imageUrls = parseProductImageUrls(formData);
    const supabase = createAdminClient();

    const { data: product, error } = await supabase
      .from("products")
      .insert(data)
      .select("id")
      .single();

    if (error) {
      throw new Error(error.message);
    }

    await syncProductImages(product.id, imageUrls);
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/products");
  redirect("/products");
}

export async function updateProduct(id: string, formData: FormData) {
  await requireAdmin();

  try {
    const data = parseProductForm(formData);
    const imageUrls = parseProductImageUrls(formData);
    const supabase = createAdminClient();

    const { error } = await supabase.from("products").update(data).eq("id", id);

    if (error) {
      throw new Error(error.message);
    }

    await syncProductImages(id, imageUrls);
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/products");
  redirect("/products");
}

export async function deleteProduct(id: string) {
  await requireAdmin();

  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/products");
}

export async function toggleProductField(
  productId: string,
  field: "is_active" | "is_featured",
  value: boolean
) {
  await requireAdmin();

  try {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from("products")
      .update({ [field]: value })
      .eq("id", productId);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/products");
}
