import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { Eyebrow, linkButton, PixelStairs, Sticker } from "./decorations";
import { AddedToTrackerToast, AutofillMock, TrackerMock } from "./mocks";
import { HERO, TAGLINE } from "./content";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b-2 border-hard bg-primary bg-[radial-gradient(color-mix(in_oklab,var(--hard)_22%,transparent)_1px,transparent_1px)] bg-size-[24px_24px] text-primary-foreground"
    >
      <PixelStairs className="absolute top-4 left-4 text-background/60" />
      <PixelStairs className="absolute right-4 bottom-4 hidden text-background/60 lg:block" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
        <div>
          <Eyebrow className="text-primary-foreground">{HERO.eyebrow}</Eyebrow>
          <h1
            id="hero-title"
            className="mt-4 text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl lg:text-6xl"
          >
            {TAGLINE}
          </h1>
          <p className="mt-6 max-w-xl text-lg">{HERO.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className={linkButton({
                variant: "inverse",
                size: "xl",
                className: "rounded-full",
              })}
            >
              Get started
              <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
            </Link>
            <Link href="/login" className={linkButton({ variant: "pop-outline", size: "xl" })}>
              Log in
            </Link>
          </div>
        </div>

        {/* Product preview. Decorative: the same information is in the text. */}
        <div
          aria-hidden="true"
          className="relative mx-auto mt-12 mb-10 w-full max-w-md lg:my-0 lg:max-w-none"
        >
          {/* The sticker sits fully above the card so it doesn't cover the card's title */}
          <Sticker className="absolute -top-11 left-2 z-10">{HERO.sticker} ✦</Sticker>
          {/* pb-16 leaves an empty strip at the bottom for the Autofill card to overlap */}
          <TrackerMock className="border-2 border-hard pb-16 shadow-[8px_8px_0_var(--hard)] ring-0" />
          <AddedToTrackerToast className="absolute -top-9 -right-2 hidden border-2 border-hard shadow-[4px_4px_0_var(--hard)] ring-0 sm:flex lg:-right-6" />
          <AutofillMock
            compact
            className="absolute -right-2 -bottom-10 hidden w-60 border-2 border-hard shadow-[4px_4px_0_var(--hard)] ring-0 sm:flex lg:-right-6"
          />
        </div>
      </div>
    </section>
  );
}
