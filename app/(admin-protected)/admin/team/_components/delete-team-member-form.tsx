"use client";

import { useActionState } from "react";

import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";
import { deleteTeamMember, type DeleteTeamMemberState } from "@/app/(admin-protected)/admin/team/actions";

const initialDeleteState: DeleteTeamMemberState = {};

export function DeleteTeamMemberForm({ id, name }: { id: string; name: string }) {
  const [state, formAction, pending] = useActionState(deleteTeamMember, initialDeleteState);

  return (
    <form action={formAction} className="mt-10 max-w-3xl rounded-xl border border-error/40 bg-surface p-5">
      <input type="hidden" name="id" value={id} />
      <h2 className="font-serif text-2xl font-bold text-primary">Delete team member</h2>
      <p className="mt-2 text-sm leading-relaxed text-secondary">Permanently delete {name} and remove the current profile photo from private Storage.</p>
      <label className="mt-4 flex min-h-11 items-center gap-3 text-sm font-semibold text-primary">
        <input name="confirmDelete" type="checkbox" className="size-5 accent-error" />
        I understand this cannot be undone.
      </label>
      {state.error ? <div className="mt-4"><FeedbackMessage tone="error" title="Delete unavailable">{state.error}</FeedbackMessage></div> : null}
      {state.warning ? <div className="mt-4"><FeedbackMessage tone="warning" title="Deleted with cleanup warning">{state.warning}</FeedbackMessage></div> : null}
      {state.deleted
        ? <Button href="/admin/team" variant="secondary" className="mt-4">Return to Team</Button>
        : <Button type="submit" variant="destructive" disabled={pending} className="mt-4">{pending ? "Deleting…" : "Delete team member"}</Button>}
    </form>
  );
}
