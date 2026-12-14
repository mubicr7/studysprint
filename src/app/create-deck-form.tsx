"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { name: "", errors: {} };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(
    createDeckAction,
    initialState,
  );
  const error = state.errors.name;

  return (
    <form action={formAction} className="mt-8">
      <label htmlFor="name" className="block text-sm font-medium">
        Deck name
      </label>
      <div className="mt-1 flex gap-2">
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={state.name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "name-error" : undefined}
          className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          Create deck
        </button>
      </div>
      {error && (
        <p id="name-error" role="alert" className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
