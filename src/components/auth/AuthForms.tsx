"use client";

import { useActionState } from "react";
import { signup, login } from "@/app/actions/auth";
import { SubmitButton } from "@/components/SubmitButton";
import type { FormState } from "@/lib/form";

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages || messages.length === 0) return null;
  return <p className="mt-1 text-xs text-red-600">{messages[0]}</p>;
}

export function SignupForm() {
  const [state, action] = useActionState<FormState, FormData>(signup, null);
  return (
    <form action={action} className="space-y-4">
      {state?.error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}
      <div>
        <label className="label" htmlFor="name">
          Nom complet
        </label>
        <input
          id="name"
          name="name"
          className="input"
          placeholder="Ex. Aïssa Ngono"
          defaultValue={state?.values?.name}
          required
        />
        <FieldError messages={state?.fieldErrors?.name} />
      </div>
      <div>
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          placeholder="vous@exemple.com"
          defaultValue={state?.values?.email}
          required
        />
        <FieldError messages={state?.fieldErrors?.email} />
      </div>
      <div>
        <label className="label" htmlFor="password">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="input"
          placeholder="Au moins 6 caractères"
          required
        />
        <FieldError messages={state?.fieldErrors?.password} />
      </div>
      <SubmitButton className="w-full" pendingText="Création…">
        Créer mon compte
      </SubmitButton>
    </form>
  );
}

export function LoginForm() {
  const [state, action] = useActionState<FormState, FormData>(login, null);
  return (
    <form action={action} className="space-y-4">
      {state?.error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}
      <div>
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          placeholder="vous@exemple.com"
          defaultValue={state?.values?.email}
          required
        />
        <FieldError messages={state?.fieldErrors?.email} />
      </div>
      <div>
        <label className="label" htmlFor="password">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="input"
          required
        />
        <FieldError messages={state?.fieldErrors?.password} />
      </div>
      <SubmitButton className="w-full" pendingText="Connexion…">
        Se connecter
      </SubmitButton>
    </form>
  );
}
