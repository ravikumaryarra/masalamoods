import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'MasalaMoods',
  description: 'Forgotten flavours of India',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">

        {/* ===================================== */}
        {/* NAVBAR */}
        {/* ===================================== */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

            {/* LEFT — Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--mm-accent)] text-black font-bold flex items-center justify-center">
                MM
              </div>
              <div>
                <h1 className="font-bold text-lg">MasalaMoods</h1>
                <p className="text-xs text-white/70 -mt-1">Forgotten flavours of India</p>
              </div>
            </Link>

            {/* RIGHT — Nav Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
              <Link href="/states" className="hover:text-[var(--mm-accent)] transition">
                States
              </Link>

              <Link href="/recipes" className="hover:text-[var(--mm-accent)] transition">
                Recipes
              </Link>

              <Link
                href="/submit"
                className="px-5 py-2 rounded-full bg-[var(--mm-accent)] text-black font-semibold hover:opacity-90 transition"
              >
                Submit
              </Link>
            </nav>

            {/* MOBILE MENU (simple version) */}
            <div className="md:hidden">
              <details className="relative">
                <summary className="cursor-pointer px-3 py-2 bg-white/5 rounded-lg border border-white/10">
                  Menu
                </summary>
                <div className="absolute right-0 mt-2 w-40 rounded-xl bg-black/90 backdrop-blur-xl p-3 border border-white/10 flex flex-col text-sm space-y-3">
                  <Link href="/states" className="hover:text-[var(--mm-accent)] transition">
                    States
                  </Link>
                  <Link href="/recipes" className="hover:text-[var(--mm-accent)] transition">
                    Recipes
                  </Link>
                  <Link
                    href="/submit"
                    className="px-4 py-2 rounded-lg bg-[var(--mm-accent)] text-black text-center"
                  >
                    Submit
                  </Link>
                </div>
              </details>
            </div>
          </div>
        </header>

        {/* ===================================== */}
        {/* CONTENT */}
        {/* ===================================== */}
        <main>{children}</main>

        {/* ===================================== */}
        {/* FOOTER */}
        {/* ===================================== */}
        <footer className="mt-20 bg-gradient-to-b from-black/30 to-black py-10 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-white/80">

            {/* BRAND */}
            <div>
              <h2 className="font-bold text-xl mb-2">
                MasalaMoods
              </h2>
              <p className="text-sm leading-relaxed">
                A living archive of India’s forgotten culinary heritage — stories, traditions,
                flavours and the memories preserved across generations.
              </p>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="font-semibold mb-3">Explore</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/states" className="hover:text-[var(--mm-accent)]">States</Link></li>
                <li><Link href="/recipes" className="hover:text-[var(--mm-accent)]">Recipes</Link></li>
                <li><Link href="/submit" className="hover:text-[var(--mm-accent)]">Submit a Recipe</Link></li>
              </ul>
            </div>

            {/* SOCIALS */}
            <div>
              <h3 className="font-semibold mb-3">Connect</h3>
              <div className="flex gap-4 text-lg">
                <Link href="#" className="hover:text-[var(--mm-accent)]">📘</Link>
                <Link href="#" className="hover:text-[var(--mm-accent)]">📸</Link>
                <Link href="#" className="hover:text-[var(--mm-accent)]">🐦</Link>
                <Link href="#" className="hover:text-[var(--mm-accent)]">▶</Link>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center text-xs text-white/40">
            © {new Date().getFullYear()} MasalaMoods — All Rights Reserved
          </div>
        </footer>

      </body>
    </html>
  );
}
