import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/storefront/ProductCard";

export default async function StorefrontHome({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await prisma.store.findUnique({
    where: { slug },
    include: {
      products: {
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!store) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {store.description && (
        <div className="card mb-8 p-6">
          <p className="text-stone-700">{store.description}</p>
        </div>
      )}

      <h1 className="mb-6 text-xl font-bold text-stone-900">
        Nos produits ({store.products.length})
      </h1>

      {store.products.length === 0 ? (
        <div className="card p-10 text-center text-stone-600">
          Cette boutique n&apos;a pas encore de produits en vente.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {store.products.map((p) => (
            <ProductCard
              key={p.id}
              slug={slug}
              product={{
                id: p.id,
                name: p.name,
                priceXaf: p.priceXaf,
                imageUrl: p.imageUrl,
                stock: p.stock,
                category: p.category,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
