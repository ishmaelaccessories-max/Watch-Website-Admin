import { BrandForm } from "@/components/admin/BrandForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { createBrand } from "@/lib/actions/brands";

export default function NewBrandPage() {
  return (
    <div>
      <PageHeader title="Add Brand" description="Create a new brand for the storefront." />
      <BrandForm action={createBrand} />
    </div>
  );
}
