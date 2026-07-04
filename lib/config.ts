/** Admin panel configuration */
export const adminConfig = {
  name: "Watch Website Admin",
  storefrontUrl: process.env.NEXT_PUBLIC_STOREFRONT_URL ?? "http://localhost:3000",
  storefrontName: process.env.NEXT_PUBLIC_STORE_NAME ?? "ISHMAEL ACCESSORIES",
  lowStockThreshold: 5,
  currency: "PKR",
  currencySymbol: "Rs",
  locale: "en-PK",
} as const;
