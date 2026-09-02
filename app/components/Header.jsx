"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#work", label: "Work" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="border-b border-ink/10 py-6">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-6 md:px-10">
        <div className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft sm:block">
          designing<span className="text-signal">/</span>building
          <br />
          for the web
        </div>

        <div className="flex h-[38px] w-[38px] items-center justify-center border border-ink/30 font-display text-sm font-semibold">
          P<span className="text-signal">/</span>S
        </div>

        <nav className="hidden gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-wider text-ink-soft transition hover:text-trace"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-[38px] w-[38px] items-center justify-center border border-ink/30 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <nav className="mt-6 flex flex-col gap-1 border-t border-ink/10 px-6 pt-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 font-mono text-sm uppercase tracking-wider text-ink-soft transition hover:text-trace"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}