export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type Order = {
  id: string;
  order_number: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  address_line: string;
  city: string;
  postal_code: string | null;
  country: string;
  notes: string | null;
  subtotal: number;
  shipping_fee: number;
  total: number;
  status: OrderStatus;
  payment_method: string;
  payment_status: string;
  created_at: string;
  updated_at: string;
};

export type OrderListItem = Pick<
  Order,
  "id" | "order_number" | "customer_name" | "total" | "status" | "created_at"
>;

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  product_slug: string | null;
  unit_price: number;
  quantity: number;
  line_total: number;
};

export type OrderWithItems = {
  order: Order;
  items: OrderItem[];
};

export type Brand = {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  description: string | null;
  created_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  position: number;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  brand_id: string | null;
  category_id: string | null;
  price: number;
  compare_at_price: number | null;
  sku: string | null;
  stock_quantity: number;
  gender: string | null;
  movement: string | null;
  case_material: string | null;
  case_size_mm: number | null;
  strap_material: string | null;
  dial_color: string | null;
  water_resistance: string | null;
  warranty_months: number | null;
  is_featured: boolean;
  is_active: boolean;
  rating_avg: number;
  rating_count: number;
  created_at: string;
  updated_at: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  url: string;
  alt: string | null;
  position: number;
  is_primary: boolean;
  created_at: string;
};

export type ProductWithRelations = Product & {
  brands: { name: string } | null;
  categories: { name: string } | null;
};

export type Review = {
  id: string;
  product_id: string;
  user_id: string | null;
  customer_name: string;
  rating: number;
  comment: string | null;
  is_approved: boolean;
  created_at: string;
};

export type ReviewWithProduct = Review & {
  products: { name: string; slug: string } | null;
};
