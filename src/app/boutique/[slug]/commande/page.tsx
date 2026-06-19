import { CheckoutView } from "@/components/storefront/CheckoutView";

export default async function CommandePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-stone-900">
        Finaliser la commande
      </h1>
      <CheckoutView slug={slug} />
    </div>
  );
}
