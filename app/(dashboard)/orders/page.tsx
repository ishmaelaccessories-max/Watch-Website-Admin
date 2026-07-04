import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { PageHeader } from "@/components/admin/PageHeader";
import { OrdersTable } from "@/components/admin/OrdersTable";
import type { OrderListItem } from "@/types/database";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  let orders: OrderListItem[] = [];

  try {
    const supabase = createAdminClient();
    let query = supabase
      .from("orders")
      .select("id, order_number, customer_name, total, status, created_at")
      .order("created_at", { ascending: false });

    if (status) query = query.eq("status", status);

    const { data } = await query;
    orders = (data ?? []) as OrderListItem[];
  } catch {
    // not configured
  }

  return (
    <div>
      <PageHeader title="Orders" description="View and manage customer orders." />

      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        <Link
          href="/orders"
          className={`shrink-0 rounded-sm border px-3 py-1 text-sm ${!status ? "border-gold text-gold" : "border-white/10 text-muted"}`}
        >
          All
        </Link>
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={`/orders?status=${s}`}
            className={`shrink-0 rounded-sm border px-3 py-1 text-sm capitalize ${status === s ? "border-gold text-gold" : "border-white/10 text-muted"}`}
          >
            {s}
          </Link>
        ))}
      </div>

      <OrdersTable orders={orders} />
    </div>
  );
}
