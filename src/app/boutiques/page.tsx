import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Logo } from "@/components/Logo";

export default async function BoutiquesPage() {
  const stores = await prisma.store.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo />
          <Link href="/inscription" className="btn-primary">
            Vendre en ligne
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <h1 className="text-3xl font-bold text-stone-900">Les boutiques</h1>
        <p className="mt-2 text-stone-600">
          Découvrez les commerçants des marchés locaux qui vendent en ligne.
        </p>

        {stores.length === 0 ? (
          <div className="card mt-8 p-10 text-center text-stone-600">
            Aucune boutique pour l&apos;instant.{" "}
            <Link
              href="/inscription"
              className="font-semibold text-brand-600 hover:underline"
            >
              Soyez le premier !
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stores.map((s) => (
              <Link
                key={s.id}
                href={`/boutique/${s.slug}`}
                className="card p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-xl font-bold text-brand-700">
                    {s.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-semibold text-stone-900">{s.name}</div>
                    <div className="text-xs text-stone-500">
                      {s.market ? `Marché ${s.market}` : s.city ?? "Cameroun"}
                    </div>
                  </div>
                </div>
                {s.description && (
                  <p className="mt-3 line-clamp-2 text-sm text-stone-600">
                    {s.description}
                  </p>
                )}
                <div className="mt-3 text-xs text-stone-500">
                  {s._count.products} produit
                  {s._count.products > 1 ? "s" : ""}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} MarketSaaS
      </footer>
    </div>
  );
}
