"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { placeOrder } from "@/app/actions/order";
import { SubmitButton } from "@/components/SubmitButton";
import { formatXaf } from "@/lib/utils";
import type { FormState } from "@/lib/form";

const PAYMENTS = [
  { value: "MOMO_MTN", label: "MTN Mobile Money", hint: "Paiement mobile MTN" },
  {
    value: "MOMO_ORANGE",
    label: "Orange Money",
    hint: "Paiement mobile Orange",
  },
  {
    value: "CASH_ON_DELIVERY",
    label: "Paiement à la livraison",
    hint: "Payez en espèces à la réception",
  },
];

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="mt-1 text-xs text-red-600">{messages[0]}</p>;
}

export function CheckoutView({ slug }: { slug: string }) {
  const { items, total } = useCart();
  const [state, action] = useActionState<FormState, FormData>(placeOrder, null);

  if (items.length === 0) {
    return (
      <div className="card p-10 text-center">
        <p className="text-stone-600">Votre panier est vide.</p>
        <Link href={`/boutique/${slug}`} className="btn-primary mt-4">
          Voir les produits
        </Link>
      </div>
    );
  }

  const cartJson = JSON.stringify(
    items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
  );

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-3">
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="cart" value={cartJson} />

      <div className="space-y-4 lg:col-span-2">
        {state?.error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {state.error}
          </div>
        )}

        <div className="card p-5">
          <h2 className="font-semibold text-stone-900">
            Informations de livraison
          </h2>
          <div className="mt-4 space-y-4">
            <div>
              <label className="label" htmlFor="customerName">
                Nom complet *
              </label>
              <input id="customerName" name="customerName" className="input" required />
              <FieldError messages={state?.fieldErrors?.customerName} />
            </div>
            <div>
              <label className="label" htmlFor="customerPhone">
                Téléphone *
              </label>
              <input
                id="customerPhone"
                name="customerPhone"
                className="input"
                placeholder="+237 6XX XXX XXX"
                required
              />
              <FieldError messages={state?.fieldErrors?.customerPhone} />
            </div>
            <div>
              <label className="label" htmlFor="customerAddress">
                Adresse de livraison *
              </label>
              <input
                id="customerAddress"
                name="customerAddress"
                className="input"
                placeholder="Quartier, rue, point de repère…"
                required
              />
              <FieldError messages={state?.fieldErrors?.customerAddress} />
            </div>
            <div>
              <label className="label" htmlFor="city">
                Ville
              </label>
              <input id="city" name="city" className="input" />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-stone-900">Mode de paiement</h2>
          <div className="mt-4 space-y-2">
            {PAYMENTS.map((p, idx) => (
              <label
                key={p.value}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-stone-200 p-3 hover:bg-stone-50"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={p.value}
                  defaultChecked={idx === 0}
                  className="h-4 w-4"
                />
                <div>
                  <div className="font-medium text-stone-900">{p.label}</div>
                  <div className="text-xs text-stone-500">{p.hint}</div>
                </div>
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-stone-400">
            Mode démo : aucun paiement réel n&apos;est effectué.
          </p>
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="card sticky top-20 p-5">
          <h2 className="font-semibold text-stone-900">Votre commande</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i.productId} className="flex justify-between">
                <span className="text-stone-600">
                  {i.name} × {i.quantity}
                </span>
                <span className="text-stone-900">
                  {formatXaf(i.priceXaf * i.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
            <span className="text-stone-600">Total</span>
            <span className="text-xl font-bold text-stone-900">
              {formatXaf(total)}
            </span>
          </div>
          <SubmitButton className="mt-4 w-full" pendingText="Validation…">
            Confirmer la commande
          </SubmitButton>
        </div>
      </div>
    </form>
  );
}
