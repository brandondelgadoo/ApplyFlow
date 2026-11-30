// Small, decorative previews of the product, built from the same components
// the real app uses. They stand in for product screenshots until we have them.
import { CheckIcon, SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const SAMPLE_APPLICATIONS = [
  { company: "Acme", role: "SWE Intern", status: "Applied" },
  { company: "Globex", role: "Data Analyst", status: "Interviewing" },
  { company: "Initech", role: "Product Intern", status: "Offer" },
  { company: "Umbrella", role: "QA Engineer", status: "Saved" },
];

function statusClass(status: string) {
  if (status === "Offer") return "bg-rating text-foreground";
  if (status === "Interviewing") return "bg-primary text-primary-foreground";
  if (status === "Saved") return "bg-muted text-muted-foreground";
  return "bg-background text-foreground";
}

/** Mini application list, used in the hero and the Job Tracker feature. */
export function TrackerMock({ className }: { className?: string }) {
  return (
    <Card className={cn("gap-0 py-0", className)}>
      <CardHeader className="border-b py-3">
        <CardTitle className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Your applications
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <ul className="divide-y">
          {SAMPLE_APPLICATIONS.map((app) => (
            <li key={app.company} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold">{app.company}</p>
                <p className="truncate text-xs text-muted-foreground">{app.role}</p>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "shrink-0 border-hard font-mono text-[0.65rem] tracking-wider uppercase",
                  statusClass(app.status),
                )}
              >
                {app.status}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/** Autofill summary panel ("Filled 10 · 2 to review · 3 need your answer"). */
export function AutofillMock({
  className,
  compact = false,
}: {
  className?: string;
  /** Just the progress bar and a one-line summary (hero). */
  compact?: boolean;
}) {
  return (
    <Card className={cn("gap-3", className)}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Autofill
        </CardTitle>
        <span className="font-mono text-xs">10 / 15</span>
      </CardHeader>
      <CardContent className="space-y-3">
        <Progress
          value={67}
          aria-label="Fields filled"
          className="[&_[data-slot=progress-indicator]]:bg-progress"
        />
        {compact ? (
          <p className="text-sm font-semibold">10 filled · 2 to review</p>
        ) : (
          <ul className="space-y-2 text-sm">
            <li className="flex items-center justify-between">
              Filled <Badge className="bg-primary text-primary-foreground">10</Badge>
            </li>
            <li className="flex items-center justify-between">
              To review <Badge className="bg-rating text-foreground">2</Badge>
            </li>
            <li className="flex items-center justify-between">
              Need your answer <Badge variant="outline">3</Badge>
            </li>
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

/** A saved answer suggested next to an open-ended question. */
export function MemoryMock({ className }: { className?: string }) {
  return (
    <Card className={cn("gap-3", className)}>
      <CardContent className="space-y-3">
        <p className="text-sm font-semibold">Why do you want to work here?</p>
        <div className="rounded-lg border border-dashed border-primary bg-muted p-3">
          <p className="flex items-center gap-1.5 font-mono text-[0.65rem] tracking-widest text-primary uppercase">
            <SparklesIcon className="size-3" aria-hidden="true" />
            From your library · Why this company
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            I&apos;ve followed your team&apos;s work on accessible tools for years, and I want to
            help build them…
          </p>
          <div className="mt-3 flex gap-2" aria-hidden="true">
            <span className="rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground">
              Use
            </span>
            <span className="rounded-md border px-2 py-1 text-xs font-semibold">Edit</span>
            <span className="rounded-md px-2 py-1 text-xs font-semibold text-muted-foreground">
              Write new
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/** Floating "Added to tracker" toast from the hero. */
export function AddedToTrackerToast({ className }: { className?: string }) {
  return (
    <Card size="sm" className={cn("flex-row items-center gap-3 px-3", className)}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <CheckIcon className="size-4" aria-hidden="true" />
      </span>
      <div className="text-sm">
        <p className="font-semibold">Added to tracker</p>
        <p className="text-xs text-muted-foreground">Acme · SWE Intern</p>
      </div>
    </Card>
  );
}
