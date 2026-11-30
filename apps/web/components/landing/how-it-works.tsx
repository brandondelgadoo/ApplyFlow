import Link from "next/link";
import { ListChecksIcon, PuzzleIcon, UserRoundIcon, WandSparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow, linkButton } from "./decorations";
import { STEPS } from "./content";

// One icon and tile color per step, like the candy icons in the reference.
const STEP_ICONS = [
  { Icon: UserRoundIcon, tile: "bg-rating" },
  { Icon: PuzzleIcon, tile: "bg-progress" },
  { Icon: WandSparklesIcon, tile: "bg-background" },
  { Icon: ListChecksIcon, tile: "bg-primary" },
];

// Faint grid lines at 50% strength, so the text on top stays easy to read.
const PAPER_GRID =
  "bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border)_50%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_50%,transparent)_1px,transparent_1px)] bg-size-[20px_20px]";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-20 bg-primary px-4 py-16 md:px-6 md:py-20"
    >
      {/* The "notebook page": paper with binder holes along the top */}
      <div
        className={cn(
          "relative mx-auto max-w-6xl border-2 border-hard bg-background px-4 pt-16 pb-12 shadow-[8px_8px_0_var(--hard)] md:px-10",
          PAPER_GRID,
        )}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-4 -top-4 grid h-8 grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] justify-items-center overflow-hidden md:inset-x-10"
        >
          {Array.from({ length: 30 }, (_, i) => (
            <span key={i} className="size-8 rounded-full border-2 border-hard bg-primary" />
          ))}
        </div>

        <div className="text-center">
          <Eyebrow className="text-foreground">{STEPS.eyebrow}</Eyebrow>
          <h2
            id="how-it-works-title"
            className="mt-2 text-4xl font-extrabold tracking-tight uppercase md:text-5xl"
          >
            {STEPS.title}
          </h2>
          <p className="mt-2 text-muted-foreground">{STEPS.description}</p>
        </div>

        {/* gap-px over a dark background draws the lines between the cells */}
        <ol className="group/steps mt-10 grid gap-px border-2 border-hard bg-hard sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.items.map((step, index) => {
            const { Icon, tile } = STEP_ICONS[index];
            return (
              <li
                key={step.title}
                className={cn(
                  "flex flex-col items-center bg-background p-4 pb-6 text-center transition-colors duration-200 hover:bg-foreground hover:text-background",
                  // The first step starts highlighted, like the reference.
                  // Hovering any step moves the highlight there.
                  index === 0 &&
                    "bg-foreground text-background group-hover/steps:bg-background group-hover/steps:text-foreground hover:bg-foreground! hover:text-background!",
                )}
              >
                <div className="flex w-full justify-between font-mono text-[0.7rem] tracking-widest uppercase">
                  <span>Step {String(index + 1).padStart(2, "0")}</span>
                  <span>({step.where})</span>
                </div>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-6 flex size-14 items-center justify-center rounded-2xl border-2 border-hard text-foreground shadow-[3px_3px_0_var(--hard)]",
                    tile,
                  )}
                >
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 font-heading text-lg underline decoration-2 underline-offset-4">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm opacity-80">{step.description}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 text-center">
          <Link
            href="/signup"
            className={linkButton({
              variant: "inverse",
              size: "lg",
              className: "px-5 font-mono text-xs tracking-widest uppercase",
            })}
          >
            {STEPS.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
