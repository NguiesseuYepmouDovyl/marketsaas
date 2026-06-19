"use client";

import { useActionState } from "react";
import { adjustStock } from "@/app/actions/stock";
import type { FormState } from "@/lib/form";

export function StockAdjustForm({ productId }: { productId: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    adjustStock,
    null,
  );

  return (
    <form action={action} className="flex flex-wrap items-end gap-2">
      <input type="hidden" name="productId" value={productId} />
      <div>
        <label className="mb-1 block text-[11px] font-medium text-stone-500">
          Opération
        </label>
        <select name="mode" className="input py-1.5 text-sm" defaultValue="RESTOCK">
          <option value="RESTOCK">Réapprovisionner (+)</option>
          <option value="ADJUSTMENT">Définir le stock</option>
        </select>
      </div>
      <div className="w-24">
        <label className="mb-1 block text-[11px] font-medium text-stone-500">
          Quantité
        </label>
        <input
          name="quantity"
          type="number"
          step={1}
          defaultValue={0}
          className="input py-1.5 text-sm"
          required
        />
      </div>
      <div className="min-w-[8rem] flex-1">
        <label className="mb-1 block text-[11px] font-medium text-stone-500">
          Note
        </label>
        <input
          name="note"
          className="input py-1.5 text-sm"
          placeholder="Optionnel"
        />
      </div>
      <button type="submit" disabled={pending} className="btn-secondary py-1.5">
        {pending ? "…" : "Appliquer"}
      </button>
      {state?.error && (
        <p className="w-full text-xs text-red-600">{state.error}</p>
      )}
      {state?.success && (
        <p className="w-full text-xs text-green-600">{state.success}</p>
      )}
    </form>
  );
}
