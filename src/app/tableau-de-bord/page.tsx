import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { formatXaf, statusLabel } from "@/lib/utils";

export default async function DashboardHome() {
  const user = await requireUser();

  if (!user.store) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <div className="text-4xl">🏪</div>
        <h1 className="mt-3 text-2xl font-bold text-stone-900">
          Bienvenue {user.name.split(" ")[0]} !
        </h1>
        <p className="mt-2 text-stone-600">
          Vous n&apos;avez pas encore de boutique. Créez-la pour commencer à
          vendre en ligne.
        </p>
        <Link
          href="/tableau-de-bord/boutique/nouvelle"
          className="btn-primary mt-6 px-6 py-3"
        >
          Créer ma boutique
        </Link>
      </div>
    );
  }

  const storeId = user.store.id;
  const [productCount, lowStock, pendingOrders, deliveredAgg, recentOrders] =
    await Promise.all([
      prisma.product.count({ where: { storeId } }),
      prisma.product.findMany({
        where: { storeId },
        orderBy: { stock: "asc" },
      }),
      prisma.order.count({ where: { storeId, status: "PENDING" } }),
      prisma.order.aggregate({
        where: { storeId, status: "DELIVERED" },
        _sum: { totalXaf: true },
      }),
      prisma.order.findMany({
        where: { storeId },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  const lowStockItems = lowStock.filter((p) => p.stock <= p.lowStockThreshold);
  const revenue = deliveredAgg._sum.totalXaf ?? 0;

  const stats = [
    { label: "Produits", value: String(productCount), icon: "🛍️" },
    { label: "Stock bas", value: String(lowStockItems.length), icon: "⚠️" },
    { label: "Commandes en attente", value: String(pendingOrders), icon: "🧾" },
    { label: "Revenu (livré)", value: formatXaf(revenue), icon: "💰" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Tableau de bord
          </h1>
          <p className="text-sm text-stone-600">{user.store.name}</p>
        </div>
        <Link
          href="/tableau-de-bord/produits/nouveau"
          className="btn-primary"
        >
          + Ajouter un produit
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <div className="text-2xl">{s.icon}</div>
            <div className="mt-2 text-2xl font-bold text-stone-900">
              {s.value}
            </div>
            <div className="text-sm text-stone-500">{s.label}</div>
          </div>
        ))}
      </div>

      {lowStockItems.length > 0 && (
        <div className="card p-5">
          <h2 className="font-semibold text-stone-900">
            ⚠️ Alertes de stock bas
          </h2>
          <ul className="mt-3 divide-y divide-stone-100">
            {lowStockItems.slice(0, 5).map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between py-2 text-sm"
              >
                <span className="text-stone-700">{p.name}</span>
                <span className="badge bg-red-100 text-red-700">
                  {p.stock} en stock
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/tableau-de-bord/stock"
            className="mt-3 inline-block text-sm font-semibold text-brand-600 hover:underline"
          >
            Gérer le stock →
          </Link>
        </div>
      )}

      <div className="card p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-stone-900">Dernières commandes</h2>
          <Link
            href="/tableau-de-bord/commandes"
            className="text-sm font-semibold text-brand-600 hover:underline"
          >
            Voir tout →
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="mt-3 text-sm text-stone-500">
            Aucune commande pour l&apos;instant.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-stone-100">
            {recentOrders.map((o) => (
              <li key={o.id} className="flex items-center justify-between py-2.5">
                <div>
                  <Link
                    href={`/tableau-de-bord/commandes/${o.id}`}
                    className="text-sm font-medium text-stone-900 hover:underline"
                  >
                    {o.reference}
                  </Link>
                  <div className="text-xs text-stone-500">{o.customerName}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-stone-900">
                    {formatXaf(o.totalXaf)}
                  </div>
                  <div className="text-xs text-stone-500">
                    {statusLabel(o.status)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
