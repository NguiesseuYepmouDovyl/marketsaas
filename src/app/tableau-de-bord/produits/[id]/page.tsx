import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireStore } from "@/lib/auth";
import { ProductForm } from "@/components/dashboard/ProductForm";

export default async function EditProduitPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { store } = await requireStore();
  const product = await prisma.product.findFirst({
    where: { id, storeId: store.id },
  });
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/tableau-de-bord/produits"
        className="text-sm text-stone-500 hover:underline"
      >
        ← Retour aux produits
      </Link>
      <h1 className="mt-2 text-2xl font-bold text-stone-900">
        Modifier le produit
      </h1>
      <div className="card mt-6 p-6">
        <ProductForm product={product} />
      </div>
    </div>
  );
}
