import { Reveal } from "./Reveal";

const details = [
  {
    label: "Address",
    value:
      "Kashi Vishwanath Complex, opp. Bhathiji Mandir, Shivam Society, Manjalpur, Vadodara, Gujarat 390011",
    href: undefined,
  },
  { label: "Phone", value: "094274 09241", href: "tel:09427409241" },
  { label: "Hours", value: "Mon – Sun · 9:00 AM – 9:00 PM", href: undefined },
  { label: "Email", value: "care@sanjeevanidental.in", href: "mailto:care@sanjeevanidental.in" },
];

export function Contact() {
  return (
    <section id="contact" className="section-pad border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow">Visit us</p>
          <h2 className="headline-lg mt-3">
            Easy to reach,
            <em className="text-highlight not-italic"> happy to help.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-12 gap-10 lg:gap-6">
          <div className="lg:col-span-4 space-y-0 divide-y divide-[var(--border)]">
            {details.map((d, i) => (
              <Reveal key={d.label} delay={i * 60}>
                {d.href ? (
                  <a
                    href={d.href}
                    className="block py-8 group transition-colors hover:text-[var(--color-forest)]"
                  >
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-muted)]">
                      {d.label}
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-display)] text-lg md:text-xl">
                      {d.value}
                    </p>
                  </a>
                ) : (
                  <div className="py-8">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-muted)]">
                      {d.label}
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-display)] text-lg md:text-xl leading-snug">
                      {d.value}
                    </p>
                  </div>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal className="lg:col-span-8" delay={80}>
            <div className="rounded-sm overflow-hidden border border-[var(--border)] shadow-[var(--shadow-soft)] min-h-[380px] lg:min-h-[480px]">
              <iframe
                title="Sanjeevani Dental Clinic location"
                src="https://www.google.com/maps?q=Manjalpur,+Vadodara,+Gujarat+390011&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] lg:min-h-[480px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
