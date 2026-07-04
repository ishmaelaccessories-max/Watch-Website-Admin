"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function requiredString(value: FormDataEntryValue | null, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${field} is required.`);
  }
  return value.trim();
}

function parseReviewForm(formData: FormData) {
  const productId = requiredString(formData.get("productId"), "Product");
  const customerName = requiredString(formData.get("customerName"), "Customer name");
  const comment = requiredString(formData.get("comment"), "Comment");

  if (comment.length < 10) {
    throw new Error("Comment must be at least 10 characters.");
  }

  const rating = Number(formData.get("rating"));
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5.");
  }

  return {
    productId,
    customerName,
    rating,
    comment,
    isApproved: formData.get("isApproved") === "on",
  };
}

async function revalidateProductReviews(productId: string) {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("products")
    .select("slug")
    .eq("id", productId)
    .maybeSingle();
  if (data?.slug) {
    revalidatePath(`/watches/${data.slug}`);
  }
}

export async function createReview(formData: FormData) {
  await requireAdmin();

  const data = parseReviewForm(formData);
  const supabase = createAdminClient();
  const { error } = await supabase.from("reviews").insert({
    product_id: data.productId,
    customer_name: data.customerName,
    rating: data.rating,
    comment: data.comment,
    is_approved: data.isApproved,
  });

  if (error) {
    throw new Error(error.message);
  }

  await revalidateProductReviews(data.productId);
  revalidatePath("/reviews");
  revalidatePath("/");
  redirect("/reviews");
}

export async function toggleReviewApproval(reviewId: string, approved: boolean) {
  await requireAdmin();

  const supabase = createAdminClient();
  const { data: review } = await supabase
    .from("reviews")
    .select("product_id")
    .eq("id", reviewId)
    .maybeSingle();

  const { error } = await supabase
    .from("reviews")
    .update({ is_approved: approved })
    .eq("id", reviewId);

  if (error) {
    throw new Error(error.message);
  }

  if (review?.product_id) {
    await revalidateProductReviews(review.product_id);
  }

  revalidatePath("/reviews");
  revalidatePath("/");
}

export async function deleteReview(reviewId: string) {
  await requireAdmin();

  const supabase = createAdminClient();
  const { data: review } = await supabase
    .from("reviews")
    .select("product_id")
    .eq("id", reviewId)
    .maybeSingle();

  const { error } = await supabase.from("reviews").delete().eq("id", reviewId);

  if (error) {
    throw new Error(error.message);
  }

  if (review?.product_id) {
    await revalidateProductReviews(review.product_id);
  }

  revalidatePath("/reviews");
  revalidatePath("/");
}
