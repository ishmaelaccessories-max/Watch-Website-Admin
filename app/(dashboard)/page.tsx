import { createAdminClient } from "@/lib/supabase/admin";
import { adminConfig } from "@/lib/config";
import { formatPrice } from "@/lib/utils/format";
import type { Order } from "@/types/database";

export default async function DashboardPage() {
  let stats = {
    pending: 0,
    totalRevenue: 0,
    lowStock: 0,
    totalProducts: 0,
  };

  try {
    const supabase = createAdminClient();

    const [{ count: pending }, { data: orders }, { data: lowStock }, { count: products }] =
      await Promise.all([
        supabase
          .from("orders")
          .select("*", { count: "exact", head: true })
          .eq("status", "pending"),
        supabase.from("orders").select("total, status").neq("status", "cancelled"),
        supabase
          .from("products")
          .select("id")
          .eq("is_active", true)
          .lte("stock_quantity", adminConfig.lowStockThreshold),
        supabase
          .from("products")
          .select("*", { count: "exact", head: true })
          .eq("is_active", true),
      ]);

    const orderRows = (orders ?? []) as Pick<Order, "total" | "status">[];
    stats = {
      pending: pending ?? 0,
      totalRevenue: orderRows.reduce((s, o) => s + Number(o.total), 0),
      lowStock: lowStock?.length ?? 0,
      totalProducts: products ?? 0,
    };
  } catch {
    // Supabase not configured
  }

  const cards = [
    { label: "Pending Orders", value: stats.pending },
    { label: "Total Revenue", value: formatPrice(stats.totalRevenue) },
    { label: "Low Stock Alerts", value: stats.lowStock },
    { label: "Active Products", value: stats.totalProducts },
  ];

  return (
    <div>
      <h1 className="font-display text-xl sm:text-2xl mb-2">Dashboard</h1>
      <p className="text-sm text-muted mb-6 sm:mb-8">
        Managing {adminConfig.storefrontName}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-sm border-gold-hairline bg-surface p-4 sm:p-6">
            <p className="text-sm text-muted">{card.label}</p>
            <p className="mt-2 text-xl font-medium text-gold sm:text-2xl">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
