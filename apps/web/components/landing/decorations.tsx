import Link from "next/link";
import { ZapIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

/**
 * Button styles for a link (`<Link className={linkButton(...)}>`). Runs the
 * classes through `cn` so a variant like `pop` can replace the base rounded
 * corners and border instead of both applying.
 */
export function linkButton({
  className,
  ...variants
}: VariantProps<typeof buttonVariants> & { className?: string } = {}) {
  return cn(buttonVariants(variants), className);
}

/** ApplyFlow wordmark: violet square with a bolt, as in the Figma app screens. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 rounded-md font-heading text-lg font-bold text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg border-2 border-hard bg-primary text-primary-foreground">
        <ZapIcon className="size-4" aria-hidden="true" />
      </span>
      ApplyFlow
    </Link>
  );
}

/** Small uppercase label above a section heading ("HOW IT WORKS"). */
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "h2";
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-mono text-xs font-normal tracking-[0.2em] text-primary uppercase",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Tilted yellow sticker ("FREE TO START ✦"). */
export function Sticker({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Badge
      className={cn(
        "h-auto -rotate-3 rounded-md border-2 border-hard bg-rating px-3 py-1 font-mono text-xs tracking-widest text-foreground uppercase shadow-[3px_3px_0_var(--hard)]",
        className,
      )}
    >
      {children}
    </Badge>
  );
}

/** Pixel staircase decoration from the Figma corners. Decorative only. */
export function PixelStairs({ className, flip = false }: { className?: string; flip?: boolean }) {
  // Each square sits one step up and to the right of the last one.
  const steps = [
    [0, 3],
    [0, 2],
    [1, 2],
    [1, 1],
    [2, 1],
    [2, 0],
    [3, 0],
  ];
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none relative size-12", flip && "-scale-x-100", className)}
    >
      {steps.map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          className="absolute size-3 bg-current"
          style={{ left: x * 12, top: y * 12 }}
        />
      ))}
    </div>
  );
}
