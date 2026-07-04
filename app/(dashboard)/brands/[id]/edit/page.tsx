import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { BrandForm } from "@/components/admin/BrandForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { updateBrand } from "@/lib/actions/brands";
import type { Brand } from "@/types/database";

export default async function EditBrandPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let brand: Brand | null = null;

  try {
    const supabase = createAdminClient();
    const { data } = await supabase.from("brands").select("*").eq("id", id).single();
    brand = data as Brand | null;
  } catch {
    // not configured
  }

  if (!brand) notFound();

  const updateAction = updateBrand.bind(null, id);

  return (
    <div>
      <PageHeader title="Edit Brand" description={`Editing ${brand.name}`} />
      <BrandForm action={updateAction} brand={brand} />
    </div>
  );
}
