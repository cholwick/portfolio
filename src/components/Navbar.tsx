"use client";

import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Certificates", href: "#certificates" },
  { label: "Skills", href: "#skills" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto max-w-6xl">
        <nav className="brutal-card flex items-center justify-between rounded-2xl bg-white px-5 py-3">
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#111118] bg-[#FFD426] text-sm font-extrabold shadow-[2px_2px_0px_#111118]">
              LA
            </span>
            <span>
              {PROFILE.firstName}
              <span className="text-[#FF3B8D]">.</span>dev
            </span>
          </a>

          <div className="hidden items-center gap-2 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3.5 py-2 text-sm font-bold text-[#111118] transition-colors hover:bg-[#C8FF00]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="brutal-btn ml-2 inline-flex items-center gap-1.5 rounded-xl bg-[#FF5C35] px-4 py-2 text-sm font-bold text-white"
            >
              <Sparkles className="h-4 w-4" />
              Say Hi
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((prev) => !prev)}
            className="brutal-btn flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD426] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {open && (
          <div className="brutal-card mt-3 flex flex-col gap-2 rounded-2xl bg-white p-4 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-base font-bold hover:bg-[#C8FF00]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="brutal-btn mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5C35] px-4 py-2.5 text-base font-bold text-white"
            >
              <Sparkles className="h-4 w-4" />
              Say Hi
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
