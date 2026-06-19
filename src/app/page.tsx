import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Logo } from "@/components/Logo";
import { getCurrentUser } from "@/lib/auth";

export default async function HomePage() {
  const [user, storeCount, productCount, stores] = await Promise.all([
    getCurrentUser(),
    prisma.store.count(),
    prisma.product.count(),
    prisma.store.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { products: true } } },
    }),
  ]);

  const features = [
    {
      title: "Créez votre boutique en 2 minutes",
      desc: "Inscrivez-vous, nommez votre boutique et commencez à vendre. Aucune compétence technique requise.",
      icon: "🏪",
    },
    {
      title: "Gestion de stock centralisée",
      desc: "Suivez vos quantités en temps réel, recevez des alertes de stock bas et gardez l'historique de chaque mouvement.",
      icon: "📦",
    },
    {
      title: "Paiements adaptés au Cameroun",
      desc: "MTN Mobile Money, Orange Money ou paiement à la livraison. Vos clients paient comme ils en ont l'habitude.",
      icon: "💳",
    },
    {
      title: "Une vitrine pour chaque commerçant",
      desc: "Chaque boutique a sa propre adresse en ligne, partageable sur WhatsApp et les réseaux sociaux.",
      icon: "🔗",
    },
  ];

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-[var(--background)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo />
          <nav className="flex items-center gap-2">
            <Link href="/boutiques" className="btn-ghost">
              Boutiques
            </Link>
            {user ? (
              <Link href="/tableau-de-bord" className="btn-primary">
                Mon tableau de bord
              </Link>
            ) : (
              <>
                <Link href="/connexion" className="btn-ghost">
                  Connexion
                </Link>
                <Link href="/inscription" className="btn-primary">
                  Vendre en ligne
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-gradient-to-b from-brand-50 to-[var(--background)]">
          <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
            <div className="max-w-3xl">
              <span className="badge bg-brand-100 text-brand-700">
                Marchés Mokolo • Mboppi • et tout le Cameroun
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-stone-900 md:text-5xl">
                Transformez votre étal de marché en{" "}
                <span className="text-brand-600">boutique en ligne</span>
              </h1>
              <p className="mt-5 text-lg text-stone-600">
                MarketSaaS permet aux commerçants des marchés locaux de vendre
                en ligne, de gérer leur stock de façon centralisée et
                d&apos;encaisser via Mobile Money — le tout depuis un simple
                téléphone.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/inscription" className="btn-primary px-6 py-3">
                  Ouvrir ma boutique gratuitement
                </Link>
                <Link href="/boutiques" className="btn-secondary px-6 py-3">
                  Découvrir les boutiques
                </Link>
              </div>
              <div className="mt-10 flex gap-8 text-sm text-stone-600">
                <div>
                  <div className="text-2xl font-bold text-stone-900">
                    {storeCount}
                  </div>
                  boutiques
                </div>
                <div>
                  <div className="text-2xl font-bold text-stone-900">
                    {productCount}
                  </div>
                  produits en ligne
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold text-stone-900">
            Tout ce qu&apos;il faut pour vendre
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="card p-5">
                <div className="text-3xl">{f.icon}</div>
                <h3 className="mt-3 font-semibold text-stone-900">{f.title}</h3>
                <p className="mt-2 text-sm text-stone-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {stores.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 pb-16">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-stone-900">
                Boutiques récentes
              </h2>
              <Link
                href="/boutiques"
                className="text-sm font-semibold text-brand-600 hover:underline"
              >
                Voir tout →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {stores.map((s) => (
                <Link
                  key={s.id}
                  href={`/boutique/${s.slug}`}
                  className="card p-5 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-100 text-lg font-bold text-brand-700">
                      {s.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-stone-900">
                        {s.name}
                      </div>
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
          </section>
        )}

        <section className="bg-brand-600">
          <div className="mx-auto max-w-6xl px-4 py-14 text-center">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Prêt à vendre au-delà de votre marché ?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-100">
              Rejoignez les commerçants qui développent leurs ventes en ligne
              avec MarketSaaS.
            </p>
            <Link
              href="/inscription"
              className="btn mt-6 bg-white px-6 py-3 text-brand-700 hover:bg-brand-50"
            >
              Créer ma boutique
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-stone-500 sm:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} MarketSaaS — Fait pour le Cameroun.</p>
        </div>
      </footer>
    </div>
  );
}
