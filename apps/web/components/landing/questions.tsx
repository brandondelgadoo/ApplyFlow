import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { CONTRIBUTORS } from "./content";

function initials(name: string) {
  const parts = name.split(/[\s_-]+/).filter(Boolean);
  const letters = parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2);
  return letters.toUpperCase();
}

export function Questions() {
  return (
    <section
      id="questions"
      aria-labelledby="questions-title"
      className="scroll-mt-20 border-t bg-secondary"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <h2 id="questions-title" className="text-3xl">
          Got any questions?
        </h2>
        <p className="mt-2 text-muted-foreground">Reach out to a contributor.</p>

        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CONTRIBUTORS.map((person) => (
            <li key={person.name}>
              <Card size="sm" className="h-full items-center px-3 text-center">
                <Avatar className="size-10">
                  <AvatarFallback className="bg-primary/15 font-mono text-xs">
                    {initials(person.name)}
                  </AvatarFallback>
                </Avatar>
                <p className="w-full truncate font-semibold">{person.name}</p>
                {person.github ? (
                  <a
                    href={`https://github.com/${person.github}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-primary underline-offset-4 hover:underline"
                  >
                    GitHub profile
                    <span className="sr-only"> for {person.name} (opens in a new tab)</span>
                  </a>
                ) : (
                  <p className="text-xs text-muted-foreground">ApplyFlow team</p>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
