import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Photo } from "@/lib/photos";

type PhotoFrameProps = {
  photo: Photo;
  /** Rendered width per breakpoint. Required: a wrong guess ships an oversized file to phones. */
  sizes: string;
  /** Aspect ratio and corner classes. */
  className?: string;
  /** Pass true when a neighbouring label already says what the picture shows. */
  decorative?: boolean;
  /** Above-the-fold photographs only. */
  preload?: boolean;
  /** Laid over the photograph: a caption or a scrim. */
  children?: ReactNode;
};

/** The one way a photograph is placed on the site: clipped, sized, and blurred in. */
export function PhotoFrame({ photo, sizes, className, decorative = false, preload = false, children }: PhotoFrameProps) {
  return (
    <div className={cn("relative aspect-[3/2] overflow-hidden rounded-2xl bg-brand-tint", className)}>
      <Image
        src={photo.image}
        alt={decorative ? "" : photo.alt}
        fill
        preload={preload}
        placeholder="blur"
        sizes={sizes}
        className="object-cover"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
      {children}
    </div>
  );
}
