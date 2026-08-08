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
  X,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { adminConfig } from "@/lib/config";
import { logoutAdmin } from "@/lib/actions/auth";
import { ActionSubmit } from "@/components/ui/ActionSubmit";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/products", label: "Products", icon: Package },
  { href: "/orders", label: "Orders", icon: ShoppingCart },
  { href: "/brands", label: "Brands", icon: Tag },
  { href: "/categories", label: "Categories", icon: FolderTree },
  { href: "/reviews", label: "Reviews", icon: Star },
];

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ mobileOpen = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleNavClick = () => {
    onClose?.();
  };

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-[min(100vw-3rem,16rem)] flex-col border-r border-white/10 bg-surface transition-transform duration-200 ease-out lg:static lg:z-auto lg:w-64 lg:shrink-0 lg:translate-x-0",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex items-start justify-between border-b border-white/10 px-4 py-4 sm:px-5 sm:py-5">
        <div className="min-w-0">
          <Link href="/" className="font-display text-lg text-gold" onClick={handleNavClick}>
            {adminConfig.name}
          </Link>
          <p className="mt-1 truncate text-xs text-muted">{adminConfig.storefrontName}</p>
        </div>
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="rounded-sm p-2 text-muted transition-colors hover:bg-white/5 hover:text-foreground lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={handleNavClick}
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
          <ActionSubmit
            pendingLabel="Signing out..."
            className="flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-gold"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Sign out
          </ActionSubmit>
        </form>
      </div>
    </aside>
  );
}
