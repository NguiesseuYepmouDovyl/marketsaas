import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireStore } from "@/lib/auth";
import { formatXaf, paymentLabel } from "@/lib/utils";
import { StatusBadge } from "@/components/StatusBadge";
import { OrderStatusForm } from "@/components/dashboard/OrderStatusForm";

export default async function CommandeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { store } = await requireStore();
  const order = await prisma.order.findFirst({
    where: { id, storeId: store.id },
    include: { items: true },
  });
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/tableau-de-bord/commandes"
        className="text-sm text-stone-500 hover:underline"
      >
        ← Retour aux commandes
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            {order.reference}
          </h1>
          <p className="text-sm text-stone-500">
            {new Date(order.createdAt).toLocaleString("fr-FR")}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-5">
          <h2 className="font-semibold text-stone-900">Client</h2>
          <dl className="mt-3 space-y-1 text-sm text-stone-700">
            <div>{order.customerName}</div>
            <div>{order.customerPhone}</div>
            <div>{order.customerAddress}</div>
            {order.city && <div>{order.city}</div>}
          </dl>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold text-stone-900">Paiement & statut</h2>
          <p className="mt-3 text-sm text-stone-700">
            Mode : {paymentLabel(order.paymentMethod)}
          </p>
          <div className="mt-4">
            <OrderStatusForm id={order.id} current={order.status} />
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold text-stone-900">Articles</h2>
        <ul className="mt-3 divide-y divide-stone-100">
          {order.items.map((it) => (
            <li
              key={it.id}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <div>
                <div className="font-medium text-stone-800">
                  {it.productName}
                </div>
                <div className="text-xs text-stone-500">
                  {formatXaf(it.unitPriceXaf)} × {it.quantity}
                </div>
              </div>
              <div className="font-semibold text-stone-900">
                {formatXaf(it.unitPriceXaf * it.quantity)}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between border-t border-stone-200 pt-4">
          <span className="font-semibold text-stone-900">Total</span>
          <span className="text-lg font-bold text-stone-900">
            {formatXaf(order.totalXaf)}
          </span>
        </div>
      </div>
    </div>
  );
}
