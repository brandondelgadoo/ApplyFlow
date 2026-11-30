"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { linkButton, Logo } from "./decorations";
import { NAV_LINKS } from "./content";

export function SiteHeader() {
  // The phone menu closes itself when a link is tapped.
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <Logo />

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm font-mono text-xs tracking-widest text-muted-foreground uppercase underline-offset-8 transition-colors outline-none hover:text-foreground hover:underline hover:decoration-primary hover:decoration-2 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className={linkButton({ variant: "outline", size: "xl" })}>
            Log in
          </Link>
          <Link href="/signup" className={linkButton({ variant: "inverse", size: "xl" })}>
            Get started
          </Link>
        </div>

        {/* Phone menu */}
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            className={linkButton({
              variant: "outline",
              size: "icon-lg",
              className: "md:hidden",
            })}
            aria-label="Open menu"
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle className="font-heading text-lg">Menu</SheetTitle>
            </SheetHeader>
            <nav aria-label="Main" className="px-4">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-md px-2 py-3 font-mono text-sm tracking-widest uppercase outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto flex flex-col gap-3 p-4">
              <Link href="/login" className={linkButton({ variant: "outline", size: "xl" })}>
                Log in
              </Link>
              <Link href="/signup" className={linkButton({ variant: "pop", size: "xl" })}>
                Get started
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
