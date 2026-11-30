"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { AutofillMock, MemoryMock, TrackerMock } from "./mocks";
import { FEATURES } from "./content";

// Each folder gets its own color, like the stacked folders in the reference.
// `soft` is used for secondary text, since muted gray is unreadable on dark.
const FOLDERS = {
  autofill: { Mock: AutofillMock, color: "bg-foreground text-background", soft: "opacity-80" },
  tracker: {
    Mock: TrackerMock,
    color: "bg-secondary text-foreground",
    soft: "text-muted-foreground",
  },
  memory: { Mock: MemoryMock, color: "bg-progress text-foreground", soft: "opacity-80" },
} as const;

// How long the mouse has to rest on a folder before it opens, so sweeping
// the mouse across the stack doesn't flip through every folder.
const HOVER_DELAY_MS = 150;

type FeatureId = (typeof FEATURES.items)[number]["id"];

export function Features() {
  // Exactly one folder is open at a time.
  const [openId, setOpenId] = useState<FeatureId>("autofill");
  const folderRefs = useRef<Partial<Record<FeatureId, HTMLElement | null>>>({});
  const hoverTimer = useRef<number | undefined>(undefined);

  function openFolder(id: FeatureId) {
    const folder = folderRefs.current[id];
    const topBefore = folder?.getBoundingClientRect().top ?? 0;
    // Apply the change right away so we can measure the new layout...
    flushSync(() => setOpenId(id));
    // ...then scroll by however far the folder moved. When a folder above
    // closes, this keeps the one under the mouse in place instead of letting
    // the page jump (which used to open the wrong folder).
    const topAfter = folder?.getBoundingClientRect().top ?? 0;
    if (topAfter !== topBefore) window.scrollBy(0, topAfter - topBefore);
  }

  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-24">
        <div className="text-center">
          <div className="relative inline-block">
            <h2
              id="features-title"
              className="text-5xl font-extrabold tracking-tight uppercase md:text-7xl"
            >
              {FEATURES.title}
            </h2>
            <Badge
              variant="outline"
              className="absolute -right-2 -bottom-6 h-auto rotate-[-4deg] rounded-full border-2 border-hard bg-background px-4 py-1 font-heading text-base md:-right-6"
            >
              {FEATURES.pill}
            </Badge>
          </div>
          <p className="mt-10 text-sm text-muted-foreground">{FEATURES.hint}</p>
        </div>

        <div className="mt-14">
          {FEATURES.items.map((feature, index) => {
            const { Mock, color, soft } = FOLDERS[feature.id];
            const isOpen = feature.id === openId;
            return (
              <div
                key={feature.id}
                ref={(element) => {
                  folderRefs.current[feature.id] = element;
                }}
                // Room above each folder for its tab
                className="relative mt-12 first:mt-10"
                onPointerEnter={(event) => {
                  // Mouse only. On phones a tap already opens the folder.
                  if (event.pointerType !== "mouse" || isOpen) return;
                  window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(
                    () => openFolder(feature.id),
                    HOVER_DELAY_MS,
                  );
                }}
                onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
              >
                {/* Folder tab with the number */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute -top-9 left-0 z-10 flex h-[2.4rem] w-28 items-center rounded-t-2xl border-2 border-b-0 border-hard px-5 font-heading text-2xl font-extrabold md:w-36 md:text-3xl",
                    color,
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div
                  className={cn(
                    "rounded-2xl rounded-tl-none border-2 border-hard shadow-[0_6px_0_var(--hard)]",
                    color,
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      id={`feature-${feature.id}-button`}
                      aria-expanded={isOpen}
                      aria-controls={`feature-${feature.id}-panel`}
                      onClick={() => openFolder(feature.id)}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl rounded-tl-none px-5 py-5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:px-8"
                    >
                      <span>
                        <span className="block font-heading text-xl font-bold md:text-2xl">
                          {feature.title}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block font-sans text-sm font-normal md:text-base",
                            soft,
                          )}
                        >
                          {feature.description}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-current"
                      >
                        <ChevronDownIcon
                          className={cn("size-4 transition-transform", isOpen && "rotate-180")}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`feature-${feature.id}-panel`}
                    role="region"
                    aria-labelledby={`feature-${feature.id}-button`}
                    hidden={!isOpen}
                    className="grid gap-6 px-5 pb-8 animate-in fade-in-0 md:grid-cols-2 md:items-center md:px-8"
                  >
                    <ul className="space-y-3">
                      {feature.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <CheckIcon className="mt-1 size-4 shrink-0" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div aria-hidden="true">
                      <Mock className="mx-auto max-w-sm border-2 border-hard text-foreground ring-0" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
