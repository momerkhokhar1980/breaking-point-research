import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";

import { SITE } from "@/lib/site";

import { EmailLink, LinkedInLink } from "./EmailActions";
import { LeafSprig } from "./Leaf";
import { BrandLockup, NAV } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="relative isolate mt-20 overflow-hidden border-t border-border bg-mint">
      <LeafSprig className="absolute right-6 -bottom-8 -z-10 h-48 rotate-[18deg] opacity-30" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="min-w-0">
          <BrandLockup />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            HRO CENTRA — Center Of Workforce Excellence. {SITE.motto}
          </p>
          <p className="mt-3 text-sm">
            Led by <LinkedInLink>{SITE.lead}</LinkedInLink>
          </p>
        </div>
        <nav aria-label="Footer" className="min-w-0">
          <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-leaf-deep uppercase">Pages</h2>
          <ul className="mt-3 grid gap-2 text-sm font-semibold">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-foreground/85 hover:text-primary hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 text-sm">
          <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-leaf-deep uppercase">Islamabad HQ</h2>
          <p className="mt-3 flex gap-2 text-foreground/85">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-leaf-deep" />
            {SITE.address}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-leaf-deep" />
            {SITE.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="font-semibold text-primary hover:underline">
                {p.label}
              </a>
            ))}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            <EmailLink address={SITE.emailPrimary} page="Footer" />
            <EmailLink address={SITE.emailLead} page="Footer" />
          </p>
          <p className="mt-2">
            <LinkedInLink icon>LinkedIn profile</LinkedInLink>
            <span className="mx-2 text-muted-foreground">·</span>
            <LinkedInLink articles>LinkedIn articles</LinkedInLink>
          </p>
        </div>
      </div>
      <div className="border-t border-border/70 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} HRO Centra · www.hrocentra.com
      </div>
    </footer>
  );
}
