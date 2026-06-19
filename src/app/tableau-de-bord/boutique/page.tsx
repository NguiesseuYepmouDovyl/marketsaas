import Link from "next/link";
import { requireStore } from "@/lib/auth";
import { StoreForm } from "@/components/dashboard/StoreForm";

export default async function BoutiquePage() {
  const { store } = await requireStore();

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">Ma boutique</h1>
        <Link
          href={`/boutique/${store.slug}`}
          target="_blank"
          className="text-sm font-semibold text-brand-600 hover:underline"
        >
          Voir en ligne →
        </Link>
      </div>
      <p className="mt-1 text-sm text-stone-600">
        Adresse publique : <span className="font-mono">/boutique/{store.slug}</span>
      </p>
      <div className="card mt-6 p-6">
        <StoreForm mode="edit" store={store} />
      </div>
    </div>
  );
}
