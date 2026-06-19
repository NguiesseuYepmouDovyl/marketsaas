import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartBadge } from "@/components/cart/CartBadge";

export default async function StorefrontLayout({
  params,
  children,
}: {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}) {
  const { slug } = await params;
  const store = await prisma.store.findUnique({ where: { slug } });
  if (!store) notFound();

  return (
    <CartProvider slug={slug}>
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href={`/boutique/${slug}`} className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-lg font-bold text-brand-700">
                {store.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-stone-900">{store.name}</div>
                <div className="text-xs text-stone-500">
                  {store.market ? `Marché ${store.market}` : store.city ?? "Cameroun"}
                </div>
              </div>
            </Link>
            <CartBadge slug={slug} />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-stone-200 py-6">
          <div className="mx-auto max-w-5xl px-4 text-center text-sm text-stone-500">
            {store.phone && <p>📞 {store.phone}</p>}
            <p className="mt-1">
              Propulsé par{" "}
              <Link href="/" className="font-semibold text-brand-600">
                MarketSaaS
              </Link>
            </p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
