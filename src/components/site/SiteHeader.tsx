import { Link } from "@tanstack/react-router";
import { Mail, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { IMAGES } from "@/lib/images";
import { buildMailto, inquiryBrief, SITE } from "@/lib/site";

import type { PagePath } from "./TargetLink";

export const NAV: { to: PagePath; label: string }[] = [
  { to: "/", label: "Home" },
  { to: "/workforce", label: "Workforce" },
  { to: "/training", label: "Training Catalog" },
  { to: "/advisory", label: "Advisory" },
  { to: "/insights-awards", label: "Insights & Awards" },
  { to: "/contact", label: "Contact" },
];

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <img
        src={IMAGES.logo.url}
        alt={IMAGES.logo.alt}
        width={IMAGES.logo.width}
        height={IMAGES.logo.height}
        className={compact ? "size-11 shrink-0 rounded-lg object-contain" : "size-16 shrink-0 rounded-xl object-contain"}
      />
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-lg font-semibold tracking-wide text-primary">
          {SITE.wordmark}
        </span>
        <span className="block truncate text-[11px] font-semibold tracking-wide text-leaf-deep">
          {SITE.tagline}
        </span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const consult = buildMailto(
    inquiryBrief({ page: "Site header", request: "Book Consultation", topic: "A consultation with Omer Younus Khokhar, CHRMP" }),
  );
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-2.5 sm:px-8">
        <Link to="/" aria-label="HRO Centra home" className="min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-ring">
          <BrandLockup compact />
        </Link>
        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-full px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-mint hover:text-primary"
                activeProps={{ className: "bg-secondary text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button asChild variant="leaf" className="hidden rounded-full sm:inline-flex">
            <a href={consult}>
              <Mail aria-hidden="true" />
              Book Consultation
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm bg-card">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site pages</SheetDescription>
              <div className="mt-2">
                <BrandLockup compact />
              </div>
              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 text-base font-semibold text-foreground hover:bg-mint"
                    activeProps={{ className: "bg-secondary text-primary" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Button asChild variant="leaf" className="mt-6 w-full rounded-full">
                <a href={consult}>
                  <Mail aria-hidden="true" />
                  Book Consultation
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
