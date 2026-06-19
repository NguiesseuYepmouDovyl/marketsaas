"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireStore } from "@/lib/auth";
import { ProductSchema } from "@/lib/validation";
import type { FormState } from "@/lib/form";

function parseProductForm(formData: FormData) {
  return ProductSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    category: String(formData.get("category") ?? ""),
    priceXaf: String(formData.get("priceXaf") ?? ""),
    stock: String(formData.get("stock") ?? ""),
    lowStockThreshold: String(formData.get("lowStockThreshold") ?? "5"),
    sku: String(formData.get("sku") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? ""),
    isActive: formData.get("isActive") === "on" || formData.get("isActive") === "true",
  });
}

export async function createProduct(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { store } = await requireStore();
  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const d = parsed.data;

  await prisma.product.create({
    data: {
      storeId: store.id,
      name: d.name,
      description: d.description || null,
      category: d.category || null,
      priceXaf: d.priceXaf,
      stock: d.stock,
      lowStockThreshold: d.lowStockThreshold,
      sku: d.sku || null,
      imageUrl: d.imageUrl || null,
      isActive: d.isActive,
      stockMovements:
        d.stock > 0
          ? {
              create: {
                delta: d.stock,
                reason: "INITIAL",
                note: "Stock initial",
              },
            }
          : undefined,
    },
  });

  revalidatePath("/tableau-de-bord/produits");
  revalidatePath("/tableau-de-bord/stock");
  redirect("/tableau-de-bord/produits");
}

export async function updateProduct(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { store } = await requireStore();
  const existing = await prisma.product.findFirst({
    where: { id, storeId: store.id },
  });
  if (!existing) return { error: "Produit introuvable." };

  const parsed = parseProductForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const d = parsed.data;

  // Un changement direct du champ stock est tracé comme un ajustement.
  const stockDelta = d.stock - existing.stock;

  await prisma.product.update({
    where: { id },
    data: {
      name: d.name,
      description: d.description || null,
      category: d.category || null,
      priceXaf: d.priceXaf,
      stock: d.stock,
      lowStockThreshold: d.lowStockThreshold,
      sku: d.sku || null,
      imageUrl: d.imageUrl || null,
      isActive: d.isActive,
      stockMovements:
        stockDelta !== 0
          ? {
              create: {
                delta: stockDelta,
                reason: "ADJUSTMENT",
                note: "Ajustement via édition produit",
              },
            }
          : undefined,
    },
  });

  revalidatePath("/tableau-de-bord/produits");
  revalidatePath("/tableau-de-bord/stock");
  redirect("/tableau-de-bord/produits");
}

export async function deleteProduct(formData: FormData): Promise<void> {
  const { store } = await requireStore();
  const id = String(formData.get("id") ?? "");
  await prisma.product.deleteMany({ where: { id, storeId: store.id } });
  revalidatePath("/tableau-de-bord/produits");
  revalidatePath("/tableau-de-bord/stock");
}
