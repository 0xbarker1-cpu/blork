import Link from "next/link";
import { cn } from "cn";
import { Button } from "@/components/ui/button";

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

const tones = {
  dark: "bg-ink! text-paper! hover:bg-harbor!",
  light: "bg-paper! text-ink! hover:bg-white!",
  ghost:
    "border! border-current! bg-transparent! text-inherit! hover:bg-white/10!",
} as const;

const shape =
  "inline-flex h-12! items-center justify-center gap-3 rounded-none! px-6! text-[0.72rem]! font-medium! tracking-[0.16em]! uppercase! shadow-none!";

export function BrandButton({
  href,
  children,
  tone = "dark",
  className,
  type = "button",
  disabled,
}: {
  href?: string;
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const classes = cn(shape, tones[tone], className);
  if (href) {
    return (
      <Link href={href} className={cn(classes, "group")}>
        {children}
        <Arrow />
      </Link>
    );
  }
  return (
    <Button type={type} disabled={disabled} className={cn(classes, "group")}>
      {children}
      <Arrow />
    </Button>
  );
}
