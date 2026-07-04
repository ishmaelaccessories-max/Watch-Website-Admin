import { PageHeader } from "@/components/admin/PageHeader";
import { ReviewForm } from "@/components/admin/ReviewForm";
import { createReview } from "@/lib/actions/reviews";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Product } from "@/types/database";

export default async function NewReviewPage() {
  let products: Pick<Product, "id" | "name">[] = [];

  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("products")
      .select("id, name")
      .eq("is_active", true)
      .order("name");
    products = (data ?? []) as Pick<Product, "id" | "name">[];
  } catch {
    // not configured
  }

  return (
    <div>
      <PageHeader
        title="Add Review"
        description="Create a customer review and optionally publish it on the storefront."
      />
      <ReviewForm action={createReview} products={products} />
    </div>
  );
}
