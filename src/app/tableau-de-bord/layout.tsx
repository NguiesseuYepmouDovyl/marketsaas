import { logout } from "@/app/actions/auth";
import { requireUser } from "@/lib/auth";
import { Logo } from "@/components/Logo";
import { DashboardNav } from "@/components/dashboard/DashboardNav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b border-stone-200 bg-white md:w-64 md:border-b-0 md:border-r">
        <div className="flex flex-col gap-6 p-4 md:sticky md:top-0 md:h-screen">
          <Logo href="/tableau-de-bord" />
          <div className="rounded-lg bg-stone-50 p-3">
            <div className="text-sm font-semibold text-stone-900">
              {user.store?.name ?? "Aucune boutique"}
            </div>
            <div className="truncate text-xs text-stone-500">{user.email}</div>
          </div>
          <DashboardNav storeSlug={user.store?.slug} />
          <form action={logout} className="mt-auto">
            <button className="btn-ghost w-full justify-start text-stone-600">
              <span>↩</span> Déconnexion
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 bg-[var(--background)]">
        <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
      </main>
    </div>
  );
}
