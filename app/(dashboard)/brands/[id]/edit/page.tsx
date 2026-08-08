import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { BrandForm } from "@/components/admin/BrandForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { updateBrand } from "@/lib/actions/brands";
import type { Brand } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function EditBrandPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createAdminClient();

  const { data: brand, error } = await supabase
    .from("brands")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load brand: ${error.message}`);
  }

  if (!brand) notFound();

  const updateAction = updateBrand.bind(null, id);

  return (
    <div>
      <PageHeader title="Edit Brand" description={`Editing ${(brand as Brand).name}`} />
      <BrandForm action={updateAction} brand={brand as Brand} />
    </div>
  );
}
