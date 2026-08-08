"use client";

import { useEffect, useState } from "react";
import { X, Eye, Loader2 } from "lucide-react";
import { getOrderDetails, updateOrderStatus } from "@/lib/actions/admin";
import { formatPrice } from "@/lib/utils/format";
import { ActionSubmit } from "@/components/ui/ActionSubmit";
import type { OrderListItem, OrderWithItems } from "@/types/database";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"] as const;

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 text-sm sm:flex-row sm:justify-between sm:gap-4">
      <span className="text-muted shrink-0">{label}</span>
      <span className="sm:text-right">{value}</span>
    </div>
  );
}

function OrderDetailPanel({
  orderId,
  onClose,
}: {
  orderId: string;
  onClose: () => void;
}) {
  const [data, setData] = useState<OrderWithItems | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    (async () => {
      setLoading(true);
      setError("");
      try {
        const result = await getOrderDetails(orderId);
        if (!active) return;
        if (!result) {
          setError("Order not found.");
        } else {
          setData(result);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load order.");
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [orderId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const { order, items } = data ?? {};

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close order details"
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
      />

      <aside className="relative flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-surface shadow-xl sm:max-w-md md:max-w-lg">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6">
          <div className="min-w-0 pr-2">
            <h2 className="font-display text-lg text-gold">Order Details</h2>
            {order?.order_number ? (
              <p className="mt-0.5 truncate font-mono text-xs text-muted">{order.order_number}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-sm p-2 text-muted transition-colors hover:bg-white/5 hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-muted">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading order...
            </div>
          ) : error ? (
            <p className="py-16 text-center text-sm text-red-400">{error}</p>
          ) : order ? (
            <div className="space-y-6">
              <section className="space-y-3 rounded-sm border border-white/10 p-4">
                <h3 className="text-sm font-medium text-gold">Summary</h3>
                <DetailRow label="Status" value={<span className="capitalize">{order.status}</span>} />
                <DetailRow label="Placed" value={formatDate(order.created_at)} />
                <DetailRow label="Payment" value={order.payment_method.replace(/_/g, " ").toUpperCase()} />
                <DetailRow label="Payment status" value={<span className="capitalize">{order.payment_status}</span>} />
              </section>

              <section className="space-y-3 rounded-sm border border-white/10 p-4">
                <h3 className="text-sm font-medium text-gold">Customer</h3>
                <DetailRow label="Name" value={order.customer_name} />
                <DetailRow label="Phone" value={order.customer_phone} />
                {order.customer_email ? (
                  <DetailRow label="Email" value={order.customer_email} />
                ) : null}
              </section>

              <section className="space-y-3 rounded-sm border border-white/10 p-4">
                <h3 className="text-sm font-medium text-gold">Shipping</h3>
                <DetailRow label="Address" value={order.address_line} />
                <DetailRow label="City" value={order.city} />
                {order.postal_code ? <DetailRow label="Postal code" value={order.postal_code} /> : null}
                <DetailRow label="Country" value={order.country} />
                {order.notes ? <DetailRow label="Notes" value={order.notes} /> : null}
              </section>

              <section className="space-y-3 rounded-sm border border-white/10 p-4">
                <h3 className="text-sm font-medium text-gold">Items</h3>
                {items && items.length > 0 ? (
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                        <p className="text-sm font-medium">{item.product_name}</p>
                        <div className="mt-1 flex justify-between gap-2 text-xs text-muted">
                          <span>
                            {formatPrice(item.unit_price)} × {item.quantity}
                          </span>
                          <span className="shrink-0 text-foreground">{formatPrice(item.line_total)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted">No items found.</p>
                )}
              </section>

              <section className="space-y-2 rounded-sm border border-white/10 p-4">
                <DetailRow label="Subtotal" value={formatPrice(order.subtotal)} />
                <DetailRow label="Shipping" value={formatPrice(order.shipping_fee)} />
                <div className="flex justify-between border-t border-white/10 pt-3 text-sm font-medium">
                  <span>Total</span>
                  <span className="text-gold">{formatPrice(order.total)}</span>
                </div>
              </section>
            </div>
          ) : null}
        </div>
      </aside>
    </div>
  );
}

function OrderStatusForm({ order }: { order: OrderListItem }) {
  return (
    <form action={updateOrderStatus} className="flex w-full flex-col gap-2 sm:flex-row sm:items-center">
      <input type="hidden" name="orderId" value={order.id} />
      <select
        name="status"
        defaultValue={order.status}
        className="w-full cursor-pointer rounded-sm border border-white/10 bg-background px-2 py-1.5 text-xs sm:w-auto"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <ActionSubmit
        pendingLabel="Updating..."
        className="rounded-sm bg-gold/20 px-3 py-1.5 text-xs text-gold hover:bg-gold/30"
      >
        Update
      </ActionSubmit>
    </form>
  );
}

export function OrdersTable({ orders }: { orders: OrderListItem[] }) {
  const [viewOrderId, setViewOrderId] = useState<string | null>(null);

  if (orders.length === 0) {
    return (
      <div className="rounded-sm border-gold-hairline bg-surface py-12 text-center text-muted">
        No orders found.
      </div>
    );
  }

  return (
    <>
      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {orders.map((order) => (
          <div key={order.id} className="rounded-sm border-gold-hairline bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-mono text-xs text-gold">{order.order_number}</p>
                <p className="mt-1 font-medium">{order.customer_name}</p>
                <p className="mt-1 text-sm text-muted capitalize">{order.status}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-medium">{formatPrice(order.total)}</p>
                <button
                  type="button"
                  onClick={() => setViewOrderId(order.id)}
                  className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs text-gold"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
              </div>
            </div>
            <div className="mt-4 border-t border-white/10 pt-4">
              <OrderStatusForm order={order} />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-sm border-gold-hairline bg-surface md:block">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-muted">
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-white/5">
                <td className="px-4 py-3 font-mono text-xs">{order.order_number}</td>
                <td className="px-4 py-3">{order.customer_name}</td>
                <td className="px-4 py-3">{formatPrice(order.total)}</td>
                <td className="px-4 py-3 capitalize">{order.status}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setViewOrderId(order.id)}
                      className="cursor-pointer rounded-sm p-2 text-muted transition-colors hover:bg-white/5 hover:text-gold"
                      title="View order details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <OrderStatusForm order={order} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewOrderId ? (
        <OrderDetailPanel orderId={viewOrderId} onClose={() => setViewOrderId(null)} />
      ) : null}
    </>
  );
}
