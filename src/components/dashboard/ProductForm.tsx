"use client";

import { useActionState } from "react";
import { createProduct, updateProduct } from "@/app/actions/product";
import { SubmitButton } from "@/components/SubmitButton";
import type { FormState } from "@/lib/form";
import type { Product } from "@/generated/prisma/client";

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="mt-1 text-xs text-red-600">{messages[0]}</p>;
}

export function ProductForm({ product }: { product?: Product }) {
  const action = product
    ? updateProduct.bind(null, product.id)
    : createProduct;
  const [state, formAction] = useActionState<FormState, FormData>(action, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}
      <div>
        <label className="label" htmlFor="name">
          Nom du produit *
        </label>
        <input
          id="name"
          name="name"
          className="input"
          defaultValue={product?.name}
          required
        />
        <FieldError messages={state?.fieldErrors?.name} />
      </div>
      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className="input"
          defaultValue={product?.description ?? ""}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="priceXaf">
            Prix (FCFA) *
          </label>
          <input
            id="priceXaf"
            name="priceXaf"
            type="number"
            min={0}
            step={1}
            className="input"
            defaultValue={product?.priceXaf}
            required
          />
          <FieldError messages={state?.fieldErrors?.priceXaf} />
        </div>
        <div>
          <label className="label" htmlFor="category">
            Catégorie
          </label>
          <input
            id="category"
            name="category"
            className="input"
            placeholder="Ex. Vêtements, Alimentation…"
            defaultValue={product?.category ?? ""}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="stock">
            Stock {product ? "" : "initial"} *
          </label>
          <input
            id="stock"
            name="stock"
            type="number"
            min={0}
            step={1}
            className="input"
            defaultValue={product?.stock ?? 0}
            required
          />
          <FieldError messages={state?.fieldErrors?.stock} />
        </div>
        <div>
          <label className="label" htmlFor="lowStockThreshold">
            Seuil d&apos;alerte stock bas
          </label>
          <input
            id="lowStockThreshold"
            name="lowStockThreshold"
            type="number"
            min={0}
            step={1}
            className="input"
            defaultValue={product?.lowStockThreshold ?? 5}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="sku">
            Référence (SKU)
          </label>
          <input
            id="sku"
            name="sku"
            className="input"
            defaultValue={product?.sku ?? ""}
          />
        </div>
        <div>
          <label className="label" htmlFor="imageUrl">
            URL de l&apos;image
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            className="input"
            placeholder="https://…"
            defaultValue={product?.imageUrl ?? ""}
          />
          <FieldError messages={state?.fieldErrors?.imageUrl} />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm text-stone-700">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={product ? product.isActive : true}
          className="h-4 w-4 rounded border-stone-300"
        />
        Produit visible dans la boutique
      </label>
      <SubmitButton pendingText="Enregistrement…">
        {product ? "Enregistrer" : "Ajouter le produit"}
      </SubmitButton>
    </form>
  );
}
