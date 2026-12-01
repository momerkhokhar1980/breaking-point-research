import { Copy, Linkedin, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { buildMailto, briefText, inquiryBrief, SITE, type Brief } from "@/lib/site";

export async function copyBrief(brief: Brief) {
  try {
    await navigator.clipboard.writeText(briefText(brief));
    toast.success("Email brief copied", { description: "Paste it into any email or message." });
  } catch {
    toast.error("Could not copy", { description: `Please email ${SITE.emailPrimary} directly.` });
  }
}

type Props = {
  brief: Brief;
  label: string;
  variant?: "default" | "leaf" | "sun" | "outline";
  size?: "default" | "sm" | "lg";
  className?: string;
};

/** A pre-filled email button (info@ with oyk@ on CC) plus a one-click copy of the same brief. */
export function EmailActions({ brief, label, variant = "default", size = "default", className }: Props) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <Button asChild variant={variant} size={size} className="rounded-full">
        <a href={buildMailto(brief)}>
          <Mail aria-hidden="true" />
          {label}
        </a>
      </Button>
      <Button
        type="button"
        variant="outline"
        size={size}
        className="rounded-full bg-card text-foreground"
        onClick={() => copyBrief(brief)}
        aria-label={`Copy email brief: ${brief.subject}`}
      >
        <Copy aria-hidden="true" />
        Copy brief
      </Button>
    </div>
  );
}

/** An email address shown in text, linked with a subject and body for the current page. */
export function EmailLink({ address, page, className }: { address: string; page: string; className?: string }) {
  const brief = inquiryBrief({ page, request: "General inquiry", topic: "HRO Centra services" });
  const cc = address === SITE.emailPrimary ? SITE.emailLead : SITE.emailPrimary;
  return (
    <a
      href={buildMailto(brief, address, cc)}
      className={cn("font-semibold text-primary underline decoration-leaf/60 underline-offset-4 hover:decoration-leaf", className)}
    >
      {address}
    </a>
  );
}

/** Every mention of LinkedIn, the articles or Omer's credentials links out through this. */
export function LinkedInLink({
  articles = false,
  children,
  className,
  icon = false,
}: {
  articles?: boolean;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}) {
  return (
    <a
      href={articles ? SITE.linkedinArticles : SITE.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("font-semibold text-primary underline decoration-leaf/60 underline-offset-4 hover:decoration-leaf", className)}
    >
      {icon ? <Linkedin aria-hidden="true" className="mr-1 inline size-4 align-[-2px]" /> : null}
      {children}
    </a>
  );
}
