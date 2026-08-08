import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { ActionSubmit } from "@/components/ui/ActionSubmit";
import { toggleReviewApproval, deleteReview } from "@/lib/actions/reviews";
import type { Review } from "@/types/database";

type ReviewRow = Review & {
  product: { name: string; slug: string } | null;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-PK", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export default async function ReviewsPage() {
  let reviews: ReviewRow[] = [];

  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("reviews")
      .select("*, product:products(name, slug)")
      .order("created_at", { ascending: false });
    reviews = (data ?? []) as ReviewRow[];
  } catch {
    // not configured
  }

  return (
    <div>
      <PageHeader
        title="Reviews"
        description="Approve customer reviews or add new ones for the storefront."
        actionHref="/reviews/new"
        actionLabel="Add Review"
      />

      <div className="space-y-4">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-sm border-gold-hairline bg-surface p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-gold text-sm">{"★".repeat(r.rating)}</p>
                  <span className={`text-xs ${r.is_approved ? "text-green-400" : "text-amber-400"}`}>
                    {r.is_approved ? "Approved" : "Pending"}
                  </span>
                  <span className="text-xs text-muted">{formatDate(r.created_at)}</span>
                </div>
                {r.product ? (
                  <Link
                    href={`/products/${r.product_id}/edit`}
                    className="mt-2 inline-block text-xs text-gold hover:underline"
                  >
                    {r.product.name}
                  </Link>
                ) : null}
                {r.comment ? <p className="mt-3 text-sm text-muted">{r.comment}</p> : null}
                <p className="mt-2 text-xs text-muted">— {r.customer_name}</p>
              </div>
              <div className="flex shrink-0 flex-row items-center gap-4 sm:flex-col sm:items-end">
                {!r.is_approved ? (
                  <form action={toggleReviewApproval.bind(null, r.id, true)}>
                    <ActionSubmit
                      pendingLabel="Approving..."
                      className="text-xs text-green-400 hover:underline"
                    >
                      Approve
                    </ActionSubmit>
                  </form>
                ) : (
                  <form action={toggleReviewApproval.bind(null, r.id, false)}>
                    <ActionSubmit
                      pendingLabel="Updating..."
                      className="text-xs text-amber-400 hover:underline"
                    >
                      Unpublish
                    </ActionSubmit>
                  </form>
                )}
                <DeleteButton action={deleteReview.bind(null, r.id)} />
              </div>
            </div>
          </div>
        ))}
        {reviews.length === 0 ? (
          <p className="py-12 text-center text-muted">No reviews yet.</p>
        ) : null}
      </div>
    </div>
  );
}
