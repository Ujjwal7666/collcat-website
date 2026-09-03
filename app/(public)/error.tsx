"use client";

import { Button } from "@/app/_components/button";
import { EmptyState } from "@/app/_components/empty-state";
import { Section } from "@/app/_components/section";

export default function PublicError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Section>
      <EmptyState
        title="This content is temporarily unavailable"
        description="The published information could not be loaded. Please try again."
        action={<Button type="button" onClick={reset}>Try again</Button>}
      />
    </Section>
  );
}
