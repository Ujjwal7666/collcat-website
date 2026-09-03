"use client";

import { useActionState } from "react";

import { deleteClient, type DeleteClientState } from "@/app/(admin-protected)/admin/clients/actions";
import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";

const initialState: DeleteClientState = {};

export function DeleteClientForm({ id, name }: { id: string; name: string }) {
  const [state, formAction, pending] = useActionState(deleteClient, initialState);
  return <form action={formAction} className="mt-10 max-w-3xl rounded-xl border border-error/40 bg-surface p-6"><input type="hidden" name="id" value={id} /><h2 className="font-serif text-2xl font-bold text-primary">Delete client</h2><p className="mt-2 leading-relaxed text-secondary">This permanently deletes {name} and removes its stored logo.</p><label className="mt-4 flex min-h-11 items-center gap-3 text-sm font-semibold text-primary"><input name="confirmDelete" type="checkbox" className="size-5 accent-brand-700" />I understand this cannot be undone.</label>{state.error ? <div className="mt-4"><FeedbackMessage tone="error" title="Delete unavailable">{state.error}</FeedbackMessage></div> : null}{state.warning ? <div className="mt-4"><FeedbackMessage tone="warning" title="Deleted with cleanup warning">{state.warning}</FeedbackMessage></div> : null}{state.deleted ? <Button href="/admin/clients" variant="secondary" className="mt-4">Return to Clients</Button> : <Button type="submit" variant="destructive" className="mt-4" disabled={pending}>{pending ? "Deleting…" : "Delete client"}</Button>}</form>;
}
