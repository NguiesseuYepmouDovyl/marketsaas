"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { StoreSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import type { FormState } from "@/lib/form";

async function uniqueSlug(base: string, ignoreStoreId?: string): Promise<string> {
  const root = slugify(base) || "boutique";
  let slug = root;
  let i = 1;
  for (;;) {
    const found = await prisma.store.findUnique({ where: { slug } });
    if (!found || found.id === ignoreStoreId) return slug;
    i += 1;
    slug = `${root}-${i}`;
  }
}

function parseStoreForm(formData: FormData) {
  return StoreSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    city: String(formData.get("city") ?? ""),
    market: String(formData.get("market") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    logoUrl: String(formData.get("logoUrl") ?? ""),
  });
}

export async function createStore(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  if (user.store) redirect("/tableau-de-bord/boutique");

  const parsed = parseStoreForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const d = parsed.data;
  const slug = await uniqueSlug(d.name);

  await prisma.store.create({
    data: {
      ownerId: user.id,
      name: d.name,
      slug,
      description: d.description || null,
      city: d.city || null,
      market: d.market || null,
      phone: d.phone || null,
      logoUrl: d.logoUrl || null,
    },
  });

  redirect("/tableau-de-bord");
}

export async function updateStore(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  if (!user.store) redirect("/tableau-de-bord/boutique/nouvelle");

  const parsed = parseStoreForm(formData);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const d = parsed.data;

  await prisma.store.update({
    where: { id: user.store.id },
    data: {
      name: d.name,
      description: d.description || null,
      city: d.city || null,
      market: d.market || null,
      phone: d.phone || null,
      logoUrl: d.logoUrl || null,
    },
  });

  revalidatePath("/tableau-de-bord/boutique");
  return { success: "Boutique mise à jour." };
}
