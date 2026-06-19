import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireStore } from "@/lib/auth";
import { formatXaf } from "@/lib/utils";
import { StockAdjustForm } from "@/components/dashboard/StockAdjustForm";

const REASON_LABELS: Record<string, string> = {
  INITIAL: "Stock initial",
  RESTOCK: "Réapprovisionnement",
  SALE: "Vente",
  ADJUSTMENT: "Ajustement",
};

export default async function StockPage() {
  const { store } = await requireStore();

  const [products, movements] = await Promise.all([
    prisma.product.findMany({
      where: { storeId: store.id },
      orderBy: { stock: "asc" },
    }),
    prisma.stockMovement.findMany({
      where: { product: { storeId: store.id } },
      orderBy: { createdAt: "desc" },
      take: 15,
      include: { product: { select: { name: true } } },
    }),
  ]);

  const totalUnits = products.reduce((s, p) => s + p.stock, 0);
  const stockValue = products.reduce((s, p) => s + p.stock * p.priceXaf, 0);
  const lowStock = products.filter((p) => p.stock <= p.lowStockThreshold);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">
          Gestion de stock centralisée
        </h1>
        <p className="text-sm text-stone-600">
          Suivez et ajustez l&apos;inventaire de toute votre boutique en un seul
          endroit.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <div className="text-sm text-stone-500">Unités en stock</div>
          <div className="mt-1 text-2xl font-bold text-stone-900">
            {totalUnits}
          </div>
        </div>
        <div className="card p-5">
          <div className="text-sm text-stone-500">Valeur du stock</div>
          <div className="mt-1 text-2xl font-bold text-stone-900">
            {formatXaf(stockValue)}
          </div>
        </div>
        <div className="card p-5">
          <div className="text-sm text-stone-500">Produits en stock bas</div>
          <div className="mt-1 text-2xl font-bold text-red-600">
            {lowStock.length}
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="card p-10 text-center text-stone-600">
          Aucun produit.{" "}
          <Link
            href="/tableau-de-bord/produits/nouveau"
            className="font-semibold text-brand-600 hover:underline"
          >
            Ajoutez-en un
          </Link>
          .
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((p) => {
            const low = p.stock <= p.lowStockThreshold;
            return (
              <div key={p.id} className="card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-stone-900">{p.name}</div>
                    <div className="text-xs text-stone-500">
                      {formatXaf(p.priceXaf)} · seuil d&apos;alerte{" "}
                      {p.lowStockThreshold}
                    </div>
                  </div>
                  <span
                    className={
                      low
                        ? "badge bg-red-100 text-red-700"
                        : "badge bg-green-100 text-green-700"
                    }
                  >
                    {p.stock} en stock {low && "· stock bas"}
                  </span>
                </div>
                <div className="mt-3 border-t border-stone-100 pt-3">
                  <StockAdjustForm productId={p.id} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="card p-5">
        <h2 className="font-semibold text-stone-900">
          Historique des mouvements
        </h2>
        {movements.length === 0 ? (
          <p className="mt-3 text-sm text-stone-500">Aucun mouvement.</p>
        ) : (
          <ul className="mt-3 divide-y divide-stone-100">
            {movements.map((m) => (
              <li
                key={m.id}
                className="flex items-center justify-between py-2 text-sm"
              >
                <div>
                  <span className="font-medium text-stone-800">
                    {m.product.name}
                  </span>
                  <span className="ml-2 text-xs text-stone-500">
                    {REASON_LABELS[m.reason] ?? m.reason}
                    {m.note ? ` · ${m.note}` : ""}
                  </span>
                </div>
                <span
                  className={
                    m.delta >= 0
                      ? "font-semibold text-green-700"
                      : "font-semibold text-red-600"
                  }
                >
                  {m.delta >= 0 ? "+" : ""}
                  {m.delta}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
