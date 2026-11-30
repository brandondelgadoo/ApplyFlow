import Link from "next/link";
import { Logo } from "./decorations";
import { TAGLINE } from "./content";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-hard bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <Logo className="text-background" />
          <p className="mt-2 max-w-sm text-sm text-background/70">{TAGLINE}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex gap-6 text-sm">
            <li>
              <Link href="/signup" className="underline-offset-4 hover:underline">
                Sign up
              </Link>
            </li>
            <li>
              <Link href="/login" className="underline-offset-4 hover:underline">
                Log in
              </Link>
            </li>
            <li>
              <a
                href="https://github.com/brandondelgadoo/ApplyFlow"
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:underline"
              >
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="border-t border-background/15 py-4 text-center font-mono text-xs text-background/60">
        © 2026 ApplyFlow
      </p>
    </footer>
  );
}
