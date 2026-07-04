import { adminConfig } from "@/lib/config";

export function formatPrice(amount: number): string {
  const formatted = new Intl.NumberFormat(adminConfig.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
  return `${adminConfig.currencySymbol} ${formatted}`;
}
