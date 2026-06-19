import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { SignupForm } from "@/components/auth/AuthForms";
import { getCurrentUser } from "@/lib/auth";

export default async function InscriptionPage() {
  if (await getCurrentUser()) redirect("/tableau-de-bord");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="card p-8">
          <h1 className="text-2xl font-bold text-stone-900">
            Ouvrez votre boutique
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Créez votre compte commerçant gratuitement.
          </p>
          <div className="mt-6">
            <SignupForm />
          </div>
          <p className="mt-6 text-center text-sm text-stone-600">
            Déjà un compte ?{" "}
            <Link
              href="/connexion"
              className="font-semibold text-brand-600 hover:underline"
            >
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
