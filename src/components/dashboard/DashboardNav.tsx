"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/tableau-de-bord", label: "Accueil", icon: "🏠", exact: true },
  { href: "/tableau-de-bord/produits", label: "Produits", icon: "🛍️" },
  { href: "/tableau-de-bord/stock", label: "Stock", icon: "📦" },
  { href: "/tableau-de-bord/commandes", label: "Commandes", icon: "🧾" },
  { href: "/tableau-de-bord/boutique", label: "Ma boutique", icon: "⚙️" },
];

export function DashboardNav({ storeSlug }: { storeSlug?: string }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {links.map((l) => {
        const active = l.exact
          ? pathname === l.href
          : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-brand-100 text-brand-700"
                : "text-stone-600 hover:bg-stone-100",
            )}
          >
            <span>{l.icon}</span>
            {l.label}
          </Link>
        );
      })}
      {storeSlug && (
        <Link
          href={`/boutique/${storeSlug}`}
          target="_blank"
          className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50"
        >
          <span>🔗</span>
          Voir ma boutique
        </Link>
      )}
    </nav>
  );
}
