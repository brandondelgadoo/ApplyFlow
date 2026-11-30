import Link from "next/link";
import { linkButton, PixelStairs, Sticker } from "./decorations";
import { CTA } from "./content";

export function Cta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-linear-to-b from-background via-muted to-primary/60"
    >
      <PixelStairs className="absolute top-10 left-6 hidden text-background sm:block" />
      <PixelStairs className="absolute top-10 right-6 hidden text-background sm:block" flip />
      <PixelStairs className="absolute right-10 bottom-16 hidden text-background md:block" />

      <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-28">
        <Sticker>{CTA.sticker}</Sticker>
        <h2
          id="cta-title"
          className="mt-6 text-4xl leading-[0.95] font-extrabold tracking-tight text-balance uppercase md:text-7xl"
        >
          {CTA.title}
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">{CTA.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/signup" className={linkButton({ variant: "pop", size: "xl" })}>
            Get started
          </Link>
          <Link href="/login" className={linkButton({ variant: "pop-outline", size: "xl" })}>
            Log in
          </Link>
        </div>
      </div>
    </section>
  );
}
