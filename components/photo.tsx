import Image from "next/image";
import { cn } from "cn";
import { unsplash } from "@/lib/images";

export function Photo({
  id,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
}: {
  id: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      src={unsplash(id)}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn("object-cover", className)}
    />
  );
}

export function Frame({
  children,
  caption,
  className,
  ratio = "aspect-[4/3]",
}: {
  children: React.ReactNode;
  caption?: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <figure className={className}>
      <div className={cn("relative overflow-hidden bg-ink", ratio)}>{children}</div>
      {caption ? (
        <figcaption className="mt-3 max-w-prose text-xs leading-relaxed tracking-wide text-mist">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
