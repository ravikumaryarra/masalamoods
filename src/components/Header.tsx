"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-[var(--mm-bg)] shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--mm-accent)] to-[var(--mm-rose)] flex items-center justify-center text-white font-bold">
              MM
            </div>
            <div>
              <div className="font-extrabold text-[var(--mm-text)]">
                MasalaMoods
              </div>
              <div className="text-xs font-medium tracking-wide text-[rgba(145,107,55,0.75)]">
                    Forgotten flavours of India
              </div>
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-[var(--mm-text)]">
          <Link href="/states" className="hover:opacity-70">States</Link>
          <Link href="/recipes" className="hover:opacity-70">Recipes</Link>
          <Link
            href="/submit"
            className="bg-[var(--mm-accent)] text-white px-4 py-2 rounded-full hover:bg-[var(--mm-accent-light)] transition"
          >
            Submit
          </Link>
        </nav>

      </div>
    </header>
  );
}
