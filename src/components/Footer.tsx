export default function Footer() {
  return (
    <footer className="bg-[var(--mm-bg)] mt-12 py-8 border-t border-[var(--mm-accent-light)]/30">
      <div className="max-w-6xl mx-auto px-6 text-sm text-[var(--mm-text)] opacity-90 flex justify-between">
        <div>© {new Date().getFullYear()} MasalaMoods</div>
        <div className="flex gap-4">
          <a href="/about" className="hover:opacity-70">About</a>
          <a href="/contact" className="hover:opacity-70">Contact</a>
          <a href="/policy" className="hover:opacity-70">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
