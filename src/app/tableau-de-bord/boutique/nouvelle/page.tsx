import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { StoreForm } from "@/components/dashboard/StoreForm";

export default async function NouvelleBoutiquePage() {
  const user = await requireUser();
  if (user.store) redirect("/tableau-de-bord/boutique");

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-stone-900">Créer ma boutique</h1>
      <p className="mt-1 text-sm text-stone-600">
        Renseignez les informations de votre boutique en ligne.
      </p>
      <div className="card mt-6 p-6">
        <StoreForm mode="create" />
      </div>
    </div>
  );
}
