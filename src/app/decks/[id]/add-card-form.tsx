"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardState } from "@/app/actions";

const initialState: AddCardState = { front: "", back: "", errors: {} };

const fieldClass =
  "mt-1 block w-full rounded border border-slate-300 bg-white px-3 py-2";

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCardAction.bind(null, deckId),
    initialState,
  );
  const { front: frontError, back: backError } = state.errors;

  return (
    <form action={formAction} className="mt-8 space-y-4">
      <div>
        <label htmlFor="front" className="block text-sm font-medium">
          Front (question)
        </label>
        <textarea
          id="front"
          name="front"
          rows={2}
          defaultValue={state.front}
          aria-invalid={frontError ? true : undefined}
          aria-describedby={frontError ? "front-error" : undefined}
          className={fieldClass}
        />
        {frontError && (
          <p id="front-error" role="alert" className="mt-1 text-sm text-red-600">
            {frontError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="back" className="block text-sm font-medium">
          Back (answer)
        </label>
        <textarea
          id="back"
          name="back"
          rows={2}
          defaultValue={state.back}
          aria-invalid={backError ? true : undefined}
          aria-describedby={backError ? "back-error" : undefined}
          className={fieldClass}
        />
        {backError && (
          <p id="back-error" role="alert" className="mt-1 text-sm text-red-600">
            {backError}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        Add card
      </button>
    </form>
  );
}
