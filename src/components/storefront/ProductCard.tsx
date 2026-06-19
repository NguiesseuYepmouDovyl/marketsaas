"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { formatXaf } from "@/lib/utils";

export interface StoreProduct {
  id: string;
  name: string;
  priceXaf: number;
  imageUrl: string | null;
  stock: number;
  category: string | null;
}

export function ProductCard({
  slug,
  product,
}: {
  slug: string;
  product: StoreProduct;
}) {
  const { add } = useCart();
  const soldOut = product.stock <= 0;

  return (
    <div className="card flex flex-col overflow-hidden">
      <Link
        href={`/boutique/${slug}/produit/${product.id}`}
        className="block aspect-square bg-stone-100"
      >
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl text-stone-300">
            🛍️
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        {product.category && (
          <span className="text-xs text-stone-400">{product.category}</span>
        )}
        <Link
          href={`/boutique/${slug}/produit/${product.id}`}
          className="font-semibold text-stone-900 hover:text-brand-600"
        >
          {product.name}
        </Link>
        <div className="mt-1 text-lg font-bold text-brand-600">
          {formatXaf(product.priceXaf)}
        </div>
        <div className="mt-3 flex-1" />
        {soldOut ? (
          <span className="badge bg-stone-200 text-stone-500">
            Rupture de stock
          </span>
        ) : (
          <button
            onClick={() =>
              add({
                productId: product.id,
                name: product.name,
                priceXaf: product.priceXaf,
                imageUrl: product.imageUrl,
                stock: product.stock,
              })
            }
            className="btn-primary w-full"
          >
            Ajouter au panier
          </button>
        )}
      </div>
    </div>
  );
}
