import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireStore } from "@/lib/auth";
import { formatXaf } from "@/lib/utils";
import { DeleteProductButton } from "@/components/dashboard/DeleteProductButton";

export default async function ProduitsPage() {
  const { store } = await requireStore();
  const products = await prisma.product.findMany({
    where: { storeId: store.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Produits</h1>
          <p className="text-sm text-stone-600">
            {products.length} produit{products.length > 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/tableau-de-bord/produits/nouveau" className="btn-primary">
          + Ajouter
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="card p-10 text-center">
          <div className="text-4xl">🛍️</div>
          <p className="mt-3 text-stone-600">
            Aucun produit. Ajoutez votre premier article à vendre.
          </p>
          <Link
            href="/tableau-de-bord/produits/nouveau"
            className="btn-primary mt-4"
          >
            Ajouter un produit
          </Link>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-left text-xs uppercase text-stone-500">
              <tr>
                <th className="px-4 py-3">Produit</th>
                <th className="px-4 py-3">Prix</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Statut</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map((p) => {
                const low = p.stock <= p.lowStockThreshold;
                return (
                  <tr key={p.id} className="hover:bg-stone-50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-stone-900">{p.name}</div>
                      {p.category && (
                        <div className="text-xs text-stone-500">
                          {p.category}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-stone-700">
                      {formatXaf(p.priceXaf)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          low
                            ? "badge bg-red-100 text-red-700"
                            : "badge bg-green-100 text-green-700"
                        }
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {p.isActive ? (
                        <span className="text-green-700">Visible</span>
                      ) : (
                        <span className="text-stone-400">Masqué</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-4">
                        <Link
                          href={`/tableau-de-bord/produits/${p.id}`}
                          className="text-sm font-medium text-brand-600 hover:underline"
                        >
                          Modifier
                        </Link>
                        <DeleteProductButton id={p.id} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
