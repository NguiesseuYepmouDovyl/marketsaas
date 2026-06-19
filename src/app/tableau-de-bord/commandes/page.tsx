import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireStore } from "@/lib/auth";
import { formatXaf, paymentLabel } from "@/lib/utils";
import { StatusBadge } from "@/components/StatusBadge";

export default async function CommandesPage() {
  const { store } = await requireStore();
  const orders = await prisma.order.findMany({
    where: { storeId: store.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { items: true } } },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Commandes</h1>
        <p className="text-sm text-stone-600">
          {orders.length} commande{orders.length > 1 ? "s" : ""}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="card p-10 text-center">
          <div className="text-4xl">🧾</div>
          <p className="mt-3 text-stone-600">Aucune commande pour l&apos;instant.</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-left text-xs uppercase text-stone-500">
              <tr>
                <th className="px-4 py-3">Référence</th>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Paiement</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-stone-50">
                  <td className="px-4 py-3">
                    <Link
                      href={`/tableau-de-bord/commandes/${o.id}`}
                      className="font-medium text-brand-600 hover:underline"
                    >
                      {o.reference}
                    </Link>
                    <div className="text-xs text-stone-500">
                      {o._count.items} article{o._count.items > 1 ? "s" : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-stone-800">{o.customerName}</div>
                    <div className="text-xs text-stone-500">
                      {o.customerPhone}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-stone-600">
                    {paymentLabel(o.paymentMethod)}
                  </td>
                  <td className="px-4 py-3 font-semibold text-stone-900">
                    {formatXaf(o.totalXaf)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
