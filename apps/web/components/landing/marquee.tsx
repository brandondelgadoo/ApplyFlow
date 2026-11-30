import { MARQUEE_WORDS } from "./content";

/** Scrolling word band. The motion stops for people who turn on "reduce motion". */
export function Marquee() {
  // The list is doubled so the loop has no gap.
  const words = [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y-2 border-hard bg-primary py-4 text-primary-foreground"
    >
      <div className="flex w-max motion-safe:animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {words.map((word, index) => (
              <li
                key={`${word}-${index}`}
                className="flex items-center gap-6 pr-6 font-heading text-xl font-extrabold tracking-tight uppercase md:text-2xl"
              >
                {word}
                <span className="text-base">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
