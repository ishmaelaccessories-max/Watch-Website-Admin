"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tag,
  FolderTree,
  Star,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { adminConfig } from "@/lib/config";
import { logoutAdmin } from "@/lib/actions/auth";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/products", label: "Products", icon: Package },
  { href: "/orders", label: "Orders", icon: ShoppingCart },
  { href: "/brands", label: "Brands", icon: Tag },
  { href: "/categories", label: "Categories", icon: FolderTree },
  { href: "/reviews", label: "Reviews", icon: Star },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-white/10 bg-surface">
      <div className="border-b border-white/10 px-5 py-5">
        <Link href="/" className="font-display text-lg text-gold">
          {adminConfig.name}
        </Link>
        <p className="mt-1 text-xs text-muted">{adminConfig.storefrontName}</p>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors",
              isActive(href)
                ? "bg-gold/10 text-gold"
                : "text-muted hover:bg-white/5 hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="space-y-1 border-t border-white/10 px-3 py-4">
        <a
          href={adminConfig.storefrontUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-gold"
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          View Storefront
        </a>
        <form action={logoutAdmin}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-gold"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
