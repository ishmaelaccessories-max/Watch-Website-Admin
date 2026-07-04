export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function optionalString(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed || null;
}

function requiredString(value: FormDataEntryValue | null, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${field} is required.`);
  }
  return value.trim();
}

function parseBoolean(value: FormDataEntryValue | null): boolean {
  return value === "on" || value === "true" || value === "1";
}

function parseNumber(value: FormDataEntryValue | null, field: string): number {
  const num = Number(value);
  if (Number.isNaN(num)) {
    throw new Error(`${field} must be a valid number.`);
  }
  return num;
}

function parseOptionalNumber(value: FormDataEntryValue | null): number | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const num = Number(value);
  return Number.isNaN(num) ? null : num;
}

function parseOptionalInt(value: FormDataEntryValue | null): number | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const num = parseInt(value, 10);
  return Number.isNaN(num) ? null : num;
}

export function parseBrandForm(formData: FormData) {
  const name = requiredString(formData.get("name"), "Name");
  const slugInput = optionalString(formData.get("slug"));
  return {
    name,
    slug: slugify(slugInput || name),
    description: optionalString(formData.get("description")),
    logo_url: optionalString(formData.get("logo_url")),
  };
}

export function parseCategoryForm(formData: FormData) {
  const name = requiredString(formData.get("name"), "Name");
  const slugInput = optionalString(formData.get("slug"));
  return {
    name,
    slug: slugInput || slugify(name),
    description: optionalString(formData.get("description")),
    image_url: optionalString(formData.get("image_url")),
    position: parseNumber(formData.get("position") ?? "0", "Position"),
    is_active: true,
  };
}

export function parseProductForm(formData: FormData) {
  const name = requiredString(formData.get("name"), "Name");
  const slugInput = optionalString(formData.get("slug"));

  return {
    name,
    slug: slugInput || slugify(name),
    description: optionalString(formData.get("description")),
    price: parseNumber(formData.get("price"), "Price"),
    compare_at_price: parseOptionalNumber(formData.get("compare_at_price")),
    brand_id: optionalString(formData.get("brand_id")),
    category_id: optionalString(formData.get("category_id")),
    sku: optionalString(formData.get("sku")),
    stock_quantity: parseNumber(formData.get("stock_quantity") ?? "0", "Stock"),
    is_active: parseBoolean(formData.get("is_active")),
    is_featured: parseBoolean(formData.get("is_featured")),
    gender: optionalString(formData.get("gender")),
    movement: optionalString(formData.get("movement")),
    case_size_mm: parseOptionalNumber(formData.get("case_size_mm")),
    case_material: optionalString(formData.get("case_material")),
    strap_material: optionalString(formData.get("strap_material")),
    dial_color: optionalString(formData.get("dial_color")),
    water_resistance: optionalString(formData.get("water_resistance")),
    warranty_months: parseOptionalInt(formData.get("warranty_months")),
  };
}

export function parseProductImageUrls(formData: FormData): string[] {
  return formData
    .getAll("image_urls")
    .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
    .map((value) => value.trim());
}
