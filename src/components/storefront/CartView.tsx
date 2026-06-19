"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { formatXaf } from "@/lib/utils";

export function CartView({ slug }: { slug: string }) {
  const { items, total, setQuantity, remove } = useCart();

  if (items.length === 0) {
    return (
      <div className="card p-10 text-center">
        <div className="text-4xl">🛒</div>
        <p className="mt-3 text-stone-600">Votre panier est vide.</p>
        <Link href={`/boutique/${slug}`} className="btn-primary mt-4">
          Continuer mes achats
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-3 lg:col-span-2">
        {items.map((item) => (
          <div key={item.productId} className="card flex items-center gap-4 p-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-stone-100">
              {item.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl text-stone-300">
                  🛍️
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-medium text-stone-900">
                {item.name}
              </div>
              <div className="text-sm text-brand-600">
                {formatXaf(item.priceXaf)}
              </div>
              <button
                onClick={() => remove(item.productId)}
                className="mt-1 text-xs text-red-600 hover:underline"
              >
                Retirer
              </button>
            </div>
            <div className="flex items-center rounded-lg border border-stone-300">
              <button
                onClick={() => setQuantity(item.productId, item.quantity - 1)}
                className="px-3 py-1 text-lg text-stone-600"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-medium">
                {item.quantity}
              </span>
              <button
                onClick={() => setQuantity(item.productId, item.quantity + 1)}
                className="px-3 py-1 text-lg text-stone-600"
                disabled={item.quantity >= item.stock}
              >
                +
              </button>
            </div>
            <div className="w-24 text-right font-semibold text-stone-900">
              {formatXaf(item.priceXaf * item.quantity)}
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-1">
        <div className="card sticky top-20 p-5">
          <h2 className="font-semibold text-stone-900">Récapitulatif</h2>
          <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
            <span className="text-stone-600">Total</span>
            <span className="text-xl font-bold text-stone-900">
              {formatXaf(total)}
            </span>
          </div>
          <Link
            href={`/boutique/${slug}/commande`}
            className="btn-primary mt-4 w-full"
          >
            Passer la commande
          </Link>
          <Link
            href={`/boutique/${slug}`}
            className="mt-2 block text-center text-sm text-stone-500 hover:underline"
          >
            Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  );
}
