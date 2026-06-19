"use client";

import { useActionState } from "react";
import { createStore, updateStore } from "@/app/actions/store";
import { SubmitButton } from "@/components/SubmitButton";
import type { FormState } from "@/lib/form";
import type { Store } from "@/generated/prisma/client";

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="mt-1 text-xs text-red-600">{messages[0]}</p>;
}

export function StoreForm({
  mode,
  store,
}: {
  mode: "create" | "edit";
  store?: Store;
}) {
  const action = mode === "create" ? createStore : updateStore;
  const [state, formAction] = useActionState<FormState, FormData>(action, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}
      {state?.success && (
        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {state.success}
        </div>
      )}
      <div>
        <label className="label" htmlFor="name">
          Nom de la boutique *
        </label>
        <input
          id="name"
          name="name"
          className="input"
          placeholder="Ex. Chez Mama Aïssa"
          defaultValue={store?.name}
          required
        />
        <FieldError messages={state?.fieldErrors?.name} />
      </div>
      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className="input"
          placeholder="Présentez votre boutique en quelques mots…"
          defaultValue={store?.description ?? ""}
        />
        <FieldError messages={state?.fieldErrors?.description} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="market">
            Marché
          </label>
          <input
            id="market"
            name="market"
            className="input"
            placeholder="Mokolo, Mboppi…"
            defaultValue={store?.market ?? ""}
          />
        </div>
        <div>
          <label className="label" htmlFor="city">
            Ville
          </label>
          <input
            id="city"
            name="city"
            className="input"
            placeholder="Yaoundé, Douala…"
            defaultValue={store?.city ?? ""}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="phone">
            Téléphone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            className="input"
            placeholder="+237 6XX XXX XXX"
            defaultValue={store?.phone ?? ""}
          />
        </div>
        <div>
          <label className="label" htmlFor="logoUrl">
            URL du logo
          </label>
          <input
            id="logoUrl"
            name="logoUrl"
            className="input"
            placeholder="https://…"
            defaultValue={store?.logoUrl ?? ""}
          />
          <FieldError messages={state?.fieldErrors?.logoUrl} />
        </div>
      </div>
      <SubmitButton pendingText="Enregistrement…">
        {mode === "create" ? "Créer ma boutique" : "Enregistrer"}
      </SubmitButton>
    </form>
  );
}
