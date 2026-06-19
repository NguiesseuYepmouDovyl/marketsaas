import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/auth/AuthForms";
import { getCurrentUser } from "@/lib/auth";

export default async function ConnexionPage() {
  if (await getCurrentUser()) redirect("/tableau-de-bord");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="card p-8">
          <h1 className="text-2xl font-bold text-stone-900">Connexion</h1>
          <p className="mt-1 text-sm text-stone-600">
            Accédez à votre tableau de bord commerçant.
          </p>
          <div className="mt-6">
            <LoginForm />
          </div>
          <p className="mt-6 text-center text-sm text-stone-600">
            Pas encore de boutique ?{" "}
            <Link
              href="/inscription"
              className="font-semibold text-brand-600 hover:underline"
            >
              S&apos;inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
