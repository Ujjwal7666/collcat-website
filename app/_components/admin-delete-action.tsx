"use client";

import { useActionState, useRef } from "react";
import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";

type DeleteState = { error?: string };
type DeleteAction = (previousState: DeleteState, formData: FormData) => Promise<DeleteState>;

export function AdminDeleteAction({ action, id, label, subject }: { action: DeleteAction; id: string; label: string; subject: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, formAction, pending] = useActionState(action, {});
  return <><button type="button" onClick={() => dialogRef.current?.showModal()} className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-semibold text-error hover:bg-error/10" aria-label={`Delete ${label}`}><svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" /></svg>Delete</button><dialog ref={dialogRef} className="m-auto w-[min(92vw,30rem)] rounded-xl border border-border bg-surface p-0 text-primary shadow-raised backdrop:bg-brand-950/60"><form action={formAction} className="p-6"><input type="hidden" name="id" value={id} /><input type="hidden" name="confirmDelete" value="confirmed" /><h2 className="font-serif text-2xl font-bold">Delete {subject}?</h2><p className="mt-3 leading-relaxed text-secondary"><strong>{label}</strong> will be permanently deleted. This cannot be undone.</p>{state.error ? <div className="mt-4"><FeedbackMessage tone="error" title="Delete unavailable">{state.error}</FeedbackMessage></div> : null}<div className="mt-6 flex flex-wrap justify-end gap-3"><Button type="button" variant="secondary" onClick={() => dialogRef.current?.close()} disabled={pending}>Cancel</Button><Button type="submit" variant="destructive" disabled={pending}>{pending ? "Deleting…" : `Delete ${subject}`}</Button></div></form></dialog></>;
}
