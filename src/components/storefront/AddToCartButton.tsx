"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import type { StoreProduct } from "@/components/storefront/ProductCard";

export function AddToCartButton({
  slug,
  product,
}: {
  slug: string;
  product: StoreProduct;
}) {
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (product.stock <= 0) {
    return (
      <span className="badge bg-stone-200 text-stone-500">
        Rupture de stock
      </span>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="text-sm text-stone-600">Quantité</span>
        <div className="flex items-center rounded-lg border border-stone-300">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-1.5 text-lg text-stone-600"
          >
            −
          </button>
          <span className="w-10 text-center font-medium">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
            className="px-3 py-1.5 text-lg text-stone-600"
          >
            +
          </button>
        </div>
        <span className="text-xs text-stone-400">
          {product.stock} disponible{product.stock > 1 ? "s" : ""}
        </span>
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => {
            add(
              {
                productId: product.id,
                name: product.name,
                priceXaf: product.priceXaf,
                imageUrl: product.imageUrl,
                stock: product.stock,
              },
              qty,
            );
            setAdded(true);
          }}
          className="btn-primary"
        >
          {added ? "Ajouté ✓" : "Ajouter au panier"}
        </button>
        <button
          onClick={() => {
            add(
              {
                productId: product.id,
                name: product.name,
                priceXaf: product.priceXaf,
                imageUrl: product.imageUrl,
                stock: product.stock,
              },
              qty,
            );
            router.push(`/boutique/${slug}/panier`);
          }}
          className="btn-secondary"
        >
          Acheter maintenant
        </button>
      </div>
    </div>
  );
}
