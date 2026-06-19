"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

export function CartBadge({ slug }: { slug: string }) {
  const { count } = useCart();
  return (
    <Link
      href={`/boutique/${slug}/panier`}
      className="relative btn-secondary"
    >
      🛒 Panier
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
