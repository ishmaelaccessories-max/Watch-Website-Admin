"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { rethrowSupabaseError } from "@/lib/supabase/errors";
import { requireAdmin } from "@/lib/auth/admin";
import { parseBrandForm } from "@/lib/utils/form";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createBrand(formData: FormData) {
  await requireAdmin();

  try {
    const data = parseBrandForm(formData);
    const supabase = createAdminClient();
    const { error } = await supabase.from("brands").insert(data);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/brands");
  redirect("/brands");
}

export async function updateBrand(id: string, formData: FormData) {
  await requireAdmin();

  try {
    const data = parseBrandForm(formData);
    const supabase = createAdminClient();
    const { error } = await supabase.from("brands").update(data).eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/brands");
  redirect("/brands");
}

export async function deleteBrand(id: string) {
  await requireAdmin();

  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("brands").delete().eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/brands");
}
