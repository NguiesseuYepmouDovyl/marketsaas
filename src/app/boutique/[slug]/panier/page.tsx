import { CartView } from "@/components/storefront/CartView";

export default async function PanierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-stone-900">Mon panier</h1>
      <CartView slug={slug} />
    </div>
  );
}
