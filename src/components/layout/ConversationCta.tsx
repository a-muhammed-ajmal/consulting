import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { PRIMARY_CTA } from "@/lib/scalability";

type ButtonVariant = "primary" | "secondary" | "quiet" | "accent";

/**
 * The primary call to action: "Book a Conversation →", always to /contact.
 *
 * WEB §5 fixes the label including the arrow. The icon is decorative, so the
 * glyph is restated for the accessible name only.
 */
export function BookConversationButton({
  variant = "primary",
  className,
}: {
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Button href={PRIMARY_CTA.href} variant={variant} className={className}>
      Book a Conversation
      <span className="sr-only"> →</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Button>
  );
}

/**
 * The closing band. The default copy restates the start of every engagement —
 * book a conversation, agree what to fix first — and claims nothing else.
 */
export function ConversationCTABand({
  eyebrow = "Next step",
  title = "Talk through what to fix first.",
  body = "Book a conversation. We agree what to fix first, then work across the pillars.",
  aside,
}: {
  eyebrow?: string;
  title?: ReactNode;
  body?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <CTABand
      eyebrow={eyebrow}
      title={title}
      body={body}
      actions={<BookConversationButton variant="accent" />}
      aside={aside}
    />
  );
}
