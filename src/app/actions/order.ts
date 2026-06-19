"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireStore } from "@/lib/auth";
import { CheckoutSchema } from "@/lib/validation";
import { orderReference } from "@/lib/utils";
import type { FormState } from "@/lib/form";
import type { OrderStatus } from "@/generated/prisma/enums";

interface CartLine {
  productId: string;
  quantity: number;
}

export async function placeOrder(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const slug = String(formData.get("slug") ?? "");
  const store = await prisma.store.findUnique({ where: { slug } });
  if (!store) return { error: "Boutique introuvable." };

  const parsed = CheckoutSchema.safeParse({
    customerName: String(formData.get("customerName") ?? ""),
    customerPhone: String(formData.get("customerPhone") ?? ""),
    customerAddress: String(formData.get("customerAddress") ?? ""),
    city: String(formData.get("city") ?? ""),
    paymentMethod: String(formData.get("paymentMethod") ?? ""),
  });
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  let cart: CartLine[];
  try {
    cart = JSON.parse(String(formData.get("cart") ?? "[]"));
  } catch {
    return { error: "Panier invalide." };
  }
  cart = cart.filter((l) => l.productId && l.quantity > 0);
  if (cart.length === 0) return { error: "Votre panier est vide." };

  const products = await prisma.product.findMany({
    where: { id: { in: cart.map((l) => l.productId) }, storeId: store.id },
  });

  const lines = cart.map((line) => {
    const product = products.find((p) => p.id === line.productId);
    return { line, product };
  });

  for (const { line, product } of lines) {
    if (!product || !product.isActive) {
      return { error: "Un produit du panier n'est plus disponible." };
    }
    if (product.stock < line.quantity) {
      return {
        error: `Stock insuffisant pour « ${product.name} » (reste ${product.stock}).`,
      };
    }
  }

  const total = lines.reduce(
    (sum, { line, product }) => sum + (product?.priceXaf ?? 0) * line.quantity,
    0,
  );
  const reference = orderReference();

  await prisma.$transaction(async (tx) => {
    await tx.order.create({
      data: {
        storeId: store.id,
        reference,
        customerName: parsed.data.customerName,
        customerPhone: parsed.data.customerPhone,
        customerAddress: parsed.data.customerAddress,
        city: parsed.data.city || null,
        paymentMethod: parsed.data.paymentMethod,
        totalXaf: total,
        items: {
          create: lines.map(({ line, product }) => ({
            productId: product!.id,
            productName: product!.name,
            unitPriceXaf: product!.priceXaf,
            quantity: line.quantity,
          })),
        },
      },
    });

    for (const { line, product } of lines) {
      await tx.product.update({
        where: { id: product!.id },
        data: {
          stock: { decrement: line.quantity },
          stockMovements: {
            create: {
              delta: -line.quantity,
              reason: "SALE",
              note: `Vente ${reference}`,
            },
          },
        },
      });
    }
  });

  redirect(`/boutique/${slug}/confirmation/${reference}`);
}

export async function updateOrderStatus(formData: FormData): Promise<void> {
  const { store } = await requireStore();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as OrderStatus;
  const allowed: OrderStatus[] = [
    "PENDING",
    "CONFIRMED",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
  ];
  if (!allowed.includes(status)) return;

  await prisma.order.updateMany({
    where: { id, storeId: store.id },
    data: { status },
  });
  revalidatePath("/tableau-de-bord/commandes");
  revalidatePath(`/tableau-de-bord/commandes/${id}`);
}
