import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatXaf } from "@/lib/utils";
import { AddToCartButton } from "@/components/storefront/AddToCartButton";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const product = await prisma.product.findFirst({
    where: { id, isActive: true, store: { slug } },
  });
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link
        href={`/boutique/${slug}`}
        className="text-sm text-stone-500 hover:underline"
      >
        ← Retour à la boutique
      </Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div className="card aspect-square overflow-hidden bg-stone-100">
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-6xl text-stone-300">
              🛍️
            </div>
          )}
        </div>
        <div>
          {product.category && (
            <span className="text-sm text-stone-400">{product.category}</span>
          )}
          <h1 className="mt-1 text-2xl font-bold text-stone-900">
            {product.name}
          </h1>
          <div className="mt-3 text-3xl font-bold text-brand-600">
            {formatXaf(product.priceXaf)}
          </div>
          {product.description && (
            <p className="mt-4 whitespace-pre-line text-stone-700">
              {product.description}
            </p>
          )}
          <div className="mt-6">
            <AddToCartButton
              slug={slug}
              product={{
                id: product.id,
                name: product.name,
                priceXaf: product.priceXaf,
                imageUrl: product.imageUrl,
                stock: product.stock,
                category: product.category,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
