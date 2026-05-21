import { images } from "@/lib/images";
import { ChapterBridge } from "./ChapterBridge";
import { Reveal } from "./Reveal";

const stats = [
  {
    number: "15+",
    label: "Years of practice",
    desc: "Trusted by families across Vadodara since 2009.",
  },
  {
    number: "720+",
    label: "Five-star reviews",
    desc: "Consistent care that patients recommend to their own families.",
  },
  {
    number: "9 PM",
    label: "Open every evening",
    desc: "Seven days a week — appointments that fit your schedule.",
  },
];

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden">
      <Reveal className="px-6 md:px-10 pt-4 max-w-[1400px] mx-auto">
        <ChapterBridge>The Sanjeevani difference.</ChapterBridge>
      </Reveal>
      <Reveal>
        <div className="relative w-full min-h-[52vh] md:min-h-[58vh]">
          <img
            src={images.whyChoose}
            alt="Dentist caring for a patient at Sanjeevani Clinic"
            width={1200}
            height={800}
            loading="lazy"
            className="absolute inset-0 h-full w-full img-editorial"
          />
          <div
            className="absolute inset-0 bg-[var(--color-forest)]/65"
            aria-hidden="true"
          />
          <div className="relative z-10 flex min-h-[52vh] md:min-h-[58vh] items-center justify-center px-6 md:px-10 py-20 text-center">
            <div>
              <h2 className="headline-lg text-[var(--color-parchment)] max-w-2xl mx-auto">
                The Sanjeevani difference.
              </h2>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="bg-[var(--color-parchment)] border-t border-[var(--border)]">
        <div className="mx-auto max-w-[900px] px-6 md:px-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 60}>
              <div
                className={`py-10 md:py-12 text-center ${i > 0 ? "border-t border-[var(--color-gold)]/40" : ""}`}
              >
                <p className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-[var(--color-forest)]">
                  {s.number}
                </p>
                <p className="mt-2 text-sm font-semibold tracking-[0.12em] uppercase text-[var(--color-charcoal)]">
                  {s.label}
                </p>
                <p className="mt-2 text-sm text-[var(--color-muted)] max-w-md mx-auto">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
