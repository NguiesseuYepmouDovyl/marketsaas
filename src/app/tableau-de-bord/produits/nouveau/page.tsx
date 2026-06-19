import Link from "next/link";
import { requireStore } from "@/lib/auth";
import { ProductForm } from "@/components/dashboard/ProductForm";

export default async function NouveauProduitPage() {
  await requireStore();
  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/tableau-de-bord/produits"
        className="text-sm text-stone-500 hover:underline"
      >
        ← Retour aux produits
      </Link>
      <h1 className="mt-2 text-2xl font-bold text-stone-900">
        Nouveau produit
      </h1>
      <div className="card mt-6 p-6">
        <ProductForm />
      </div>
    </div>
  );
}
