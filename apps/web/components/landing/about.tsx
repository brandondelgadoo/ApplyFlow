import { CheckIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ABOUT } from "./content";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 id="about-title" className="text-3xl md:text-4xl">
            {ABOUT.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{ABOUT.description}</p>
        </div>
        <Card className="border-2 border-hard ring-0 shadow-[6px_6px_0_var(--hard)]">
          <CardHeader>
            <CardTitle className="font-heading text-lg">{ABOUT.principlesTitle}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {ABOUT.principles.map((principle) => (
                <li key={principle} className="flex gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                    <CheckIcon className="size-3.5" aria-hidden="true" />
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
