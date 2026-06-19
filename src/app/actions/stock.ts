"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireStore } from "@/lib/auth";
import type { FormState } from "@/lib/form";

export async function adjustStock(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { store } = await requireStore();
  const productId = String(formData.get("productId") ?? "");
  const mode = String(formData.get("mode") ?? "RESTOCK"); // RESTOCK | ADJUSTMENT
  const quantity = Number(formData.get("quantity") ?? "0");
  const note = String(formData.get("note") ?? "").trim();

  if (!Number.isInteger(quantity)) {
    return { error: "La quantité doit être un nombre entier." };
  }

  const product = await prisma.product.findFirst({
    where: { id: productId, storeId: store.id },
  });
  if (!product) return { error: "Produit introuvable." };

  let delta: number;
  let newStock: number;
  let reason: "RESTOCK" | "ADJUSTMENT";

  if (mode === "ADJUSTMENT") {
    // quantity = niveau de stock cible
    if (quantity < 0) return { error: "Le stock cible doit être positif." };
    newStock = quantity;
    delta = newStock - product.stock;
    reason = "ADJUSTMENT";
  } else {
    // RESTOCK : quantity = quantité ajoutée
    delta = quantity;
    newStock = product.stock + quantity;
    if (newStock < 0) return { error: "Le stock ne peut pas être négatif." };
    reason = "RESTOCK";
  }

  if (delta === 0) {
    return { error: "Aucun changement de stock." };
  }

  await prisma.product.update({
    where: { id: product.id },
    data: {
      stock: newStock,
      stockMovements: {
        create: { delta, reason, note: note || null },
      },
    },
  });

  revalidatePath("/tableau-de-bord/stock");
  revalidatePath("/tableau-de-bord/produits");
  return { success: "Stock mis à jour." };
}
