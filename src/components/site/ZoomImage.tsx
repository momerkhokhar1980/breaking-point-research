import { Expand } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

type Props = {
  image: SiteImage;
  caption?: string;
  /** Classes for the clickable frame. */
  className?: string;
  /** Classes for the image inside the frame. */
  imgClassName?: string;
  /** True only for the first image a visitor sees on a page. */
  priority?: boolean;
};

/** Photo or award visual that opens enlarged when clicked. */
export function ZoomImage({ image, caption, className, imgClassName, priority = false }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge image: ${image.alt}`}
        className={cn(
          "group relative block cursor-zoom-in overflow-hidden rounded-3xl border border-border bg-card shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className,
        )}
      >
        <img
          src={image.url}
          alt={image.alt}
          width={image.width}
          height={image.height}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          className={cn("size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]", imgClassName)}
        />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-soft">
          <Expand aria-hidden="true" className="size-3" />
          Enlarge
        </span>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[94vh] w-[94vw] max-w-5xl overflow-auto border-border bg-card p-3 sm:p-4">
          <DialogTitle className="sr-only">{image.alt}</DialogTitle>
          <img
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="mx-auto max-h-[80vh] w-auto max-w-full rounded-xl object-contain"
          />
          <DialogDescription className="px-1 text-center text-sm text-muted-foreground">
            {caption ?? image.alt}
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}
