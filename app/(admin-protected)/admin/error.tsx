"use client";

import { Button } from "@/app/_components/button";
import { FeedbackMessage } from "@/app/_components/feedback-message";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="max-w-2xl">
      <FeedbackMessage tone="error" title="The administration area could not be loaded.">
        Please try again. If the problem continues, contact the system administrator.
      </FeedbackMessage>
      <Button type="button" onClick={reset} className="mt-6">Try again</Button>
    </div>
  );
}
