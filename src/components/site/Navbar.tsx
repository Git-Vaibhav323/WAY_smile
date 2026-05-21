import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#treatments", label: "Treatments" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--color-parchment)]/92 border-b border-[var(--border)] py-3"
          : "bg-[var(--color-parchment)]/75 backdrop-blur-sm py-5 md:py-6"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex items-center justify-between">
        <a href="#home" className="group flex flex-col shrink-0">
          <span className="font-[family-name:var(--font-display)] text-lg md:text-xl tracking-tight text-[var(--color-charcoal)] transition-colors group-hover:text-[var(--color-forest)]">
            Sanjeevani
          </span>
          <span className="text-[10px] tracking-[0.18em] uppercase text-[var(--color-muted)] -mt-0.5">
            Dental & Implant Centre
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-10 relative z-[1]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[var(--color-charcoal)] hover:text-[var(--color-forest)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#teeth-test"
            className="btn-teeth-test hidden sm:inline-flex text-xs md:text-sm whitespace-nowrap"
          >
            Test your teeth
          </a>
          <a href="#booking" className="btn-primary hidden sm:inline-flex text-xs md:text-sm whitespace-nowrap">
            Book visit
          </a>
          <button
            type="button"
            className="lg:hidden p-2 -mr-2 text-[var(--color-charcoal)] text-2xl leading-none w-10 h-10"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden absolute top-full inset-x-0 bg-[var(--color-parchment)] border-b border-[var(--border)] px-6 py-8">
          <nav className="flex flex-col gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-charcoal)] hover:text-[var(--color-forest)] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-2">
              <a
                href="#teeth-test"
                onClick={() => setOpen(false)}
                className="btn-teeth-test w-fit"
              >
                Test your teeth — Free
              </a>
              <a href="#booking" onClick={() => setOpen(false)} className="btn-primary w-fit">
                Book visit
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
