import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatXaf, paymentLabel } from "@/lib/utils";
import { ClearCart } from "@/components/cart/ClearCart";

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ slug: string; ref: string }>;
}) {
  const { slug, ref } = await params;
  const order = await prisma.order.findFirst({
    where: { reference: ref, store: { slug } },
    include: { items: true },
  });
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <ClearCart />
      <div className="card p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
          ✓
        </div>
        <h1 className="mt-4 text-2xl font-bold text-stone-900">
          Commande confirmée !
        </h1>
        <p className="mt-2 text-stone-600">
          Merci {order.customerName}. Votre commande{" "}
          <span className="font-mono font-semibold">{order.reference}</span> a
          bien été enregistrée. Le commerçant vous contactera au{" "}
          {order.customerPhone}.
        </p>

        <div className="mt-6 rounded-lg bg-stone-50 p-5 text-left">
          <ul className="space-y-2 text-sm">
            {order.items.map((it) => (
              <li key={it.id} className="flex justify-between">
                <span className="text-stone-600">
                  {it.productName} × {it.quantity}
                </span>
                <span className="text-stone-900">
                  {formatXaf(it.unitPriceXaf * it.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-stone-200 pt-3">
            <span className="font-semibold text-stone-900">Total</span>
            <span className="font-bold text-stone-900">
              {formatXaf(order.totalXaf)}
            </span>
          </div>
          <div className="mt-2 text-xs text-stone-500">
            Paiement : {paymentLabel(order.paymentMethod)}
          </div>
        </div>

        <Link href={`/boutique/${slug}`} className="btn-primary mt-6">
          Retour à la boutique
        </Link>
      </div>
    </div>
  );
}
