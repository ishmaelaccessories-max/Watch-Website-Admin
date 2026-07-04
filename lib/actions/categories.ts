"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { rethrowSupabaseError } from "@/lib/supabase/errors";
import { requireAdmin } from "@/lib/auth/admin";
import { parseCategoryForm } from "@/lib/utils/form";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createCategory(formData: FormData) {
  await requireAdmin();

  try {
    const data = parseCategoryForm(formData);
    const supabase = createAdminClient();
    const { error } = await supabase.from("categories").insert(data);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/categories");
  redirect("/categories");
}

export async function updateCategory(id: string, formData: FormData) {
  await requireAdmin();

  try {
    const data = parseCategoryForm(formData);
    const supabase = createAdminClient();
    const { error } = await supabase.from("categories").update(data).eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/categories");
  redirect("/categories");
}

export async function deleteCategory(id: string) {
  await requireAdmin();

  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("categories").delete().eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    rethrowSupabaseError(error);
  }

  revalidatePath("/categories");
}
