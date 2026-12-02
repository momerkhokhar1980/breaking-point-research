import type { ReactNode } from "react";

import type { SiteImage } from "@/lib/images";

import { Container, SectionHeading } from "./Section";
import { ZoomImage } from "./ZoomImage";

/** Edge-to-edge HR dashboard visual with a short heading above it. */
export function DashboardBand({
  image,
  eyebrow,
  title,
  lead,
  children,
}: {
  image: SiteImage;
  eyebrow: string;
  title: string;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-sunlit py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
        {children ? <div className="mt-5 flex flex-wrap gap-2">{children}</div> : null}
      </Container>
      <div className="mt-10 px-3 sm:px-5">
        <ZoomImage
          image={image}
          caption={`${image.alt} — illustrative sample figures`}
          className="mx-auto aspect-[16/9] w-full max-w-[1800px] shadow-lift"
        />
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Illustrative dashboard with sample figures. Click to enlarge.
        </p>
      </div>
    </section>
  );
}
