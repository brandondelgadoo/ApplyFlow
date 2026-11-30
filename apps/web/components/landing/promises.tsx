import { Eyebrow } from "./decorations";
import { PROMISES } from "./content";

export function Promises() {
  return (
    <section aria-labelledby="promises-title" className="border-b bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Eyebrow as="h2" id="promises-title">
            {PROMISES.eyebrow}
          </Eyebrow>
          <p className="text-sm text-muted-foreground">{PROMISES.aside}</p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-dashed">
          {PROMISES.items.map((item) => (
            <li key={item.value} className="pr-4 lg:px-6 lg:first:pl-0">
              <p className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
