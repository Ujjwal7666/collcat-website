import { FeedbackMessage } from "@/app/_components/feedback-message";

export function AdminUnavailable({ children }: { children: string }) {
  return (
    <div className="mt-8 max-w-2xl">
      <FeedbackMessage tone="error" title="This area is temporarily unavailable.">
        {children}
      </FeedbackMessage>
    </div>
  );
}
