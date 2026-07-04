"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { rethrowSupabaseError } from "@/lib/supabase/errors";
import { requireAdmin } from "@/lib/auth/admin";
import { revalidatePath } from "next/cache";
import type { OrderStatus, OrderWithItems } from "@/types/database";

export async function getOrderDetails(orderId: string): Promise<OrderWithItems | null> {
  await requireAdmin();

  try {
    const supabase = createAdminClient();
    const [{ data: order, error: orderError }, { data: items, error: itemsError }] =
      await Promise.all([
        supabase.from("orders").select("*").eq("id", orderId).single(),
        supabase.from("order_items").select("*").eq("order_id", orderId),
      ]);

    if (orderError || !order) return null;
    if (itemsError) throw new Error(itemsError.message);

    return {
      order: order as OrderWithItems["order"],
      items: (items ?? []) as OrderWithItems["items"],
    };
  } catch (error) {
    rethrowSupabaseError(error);
  }
}

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();

  const orderId = formData.get("orderId") as string;
  const status = formData.get("status") as OrderStatus;

  const supabase = createAdminClient();
  await supabase
    .from("orders")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", orderId);

  revalidatePath("/orders");
  revalidatePath("/");
}
