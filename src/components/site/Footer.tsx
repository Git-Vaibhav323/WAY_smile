export function Footer() {
  const nav = [
    ["About", "#about"],
    ["Treatments", "#treatments"],
    ["Gallery", "#gallery"],
    ["Reviews", "#reviews"],
    ["FAQ", "#faq"],
    ["Book", "#booking"],
  ];

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--secondary)]/50">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 md:gap-10">
          <div>
            <a
              href="#home"
              className="font-[family-name:var(--font-display)] text-2xl md:text-3xl tracking-tight text-[var(--color-charcoal)] hover:text-[var(--color-forest)] transition-colors"
            >
              Sanjeevani
            </a>
            <p className="mt-1 text-[10px] tracking-[0.16em] uppercase text-[var(--color-muted)]">
              Dental &amp; Implant Centre
            </p>
            <p className="mt-4 text-sm text-[var(--color-muted)]" lang="gu">
              સંજીવની દાંતનું દવાખાનું અને ઇમ્પ્લાન્ટ કેન્દ્ર
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-muted)] mb-4">
              Navigate
            </p>
            <ul className="space-y-2 text-sm">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="link-underline hover:text-[var(--color-forest)] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-muted)] mb-4">
              Hours &amp; Address
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-muted)] leading-relaxed">
              <li>Mon – Sun · 9:00 AM – 9:00 PM</li>
              <li>
                Kashi Vishwanath Complex, opp. Bhathiji Mandir, Shivam Society, Manjalpur,
                Vadodara 390011
              </li>
              <li>
                <a href="tel:09427409241" className="hover:text-[var(--color-forest)] transition-colors">
                  094274 09241
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[var(--border)] text-xs text-[var(--color-muted)] text-center md:text-left">
          <p>© 2026 Sanjeevani Dental &amp; Implant Centre, Manjalpur, Vadodara</p>
        </div>
      </div>
    </footer>
  );
}
