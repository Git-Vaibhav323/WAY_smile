import { ChapterBridge } from "./ChapterBridge";
import { Reveal } from "./Reveal";

const featured = {
  name: "Riya Patel",
  location: "Manjalpur, Vadodara",
  text: "Very clean and hygienic setup, friendly staff, and skilled doctors. The clinic feels premium — yet they treat you like family. Highly recommend Sanjeevani.",
};

const secondary = [
  {
    name: "Amit Shah",
    location: "Vadodara",
    text: "My family treatment done here. Excellent work and very reasonable. Doctor explained everything patiently.",
  },
  {
    name: "Pooja Mehta",
    location: "Akota",
    text: "Great experience with tooth colour filling. Painless and quick — I left smiling wider than when I walked in.",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="section-pad relative">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <ChapterBridge>Heard from our patients.</ChapterBridge>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h2 className="headline-lg mt-3">
                Voices from
                <em className="text-highlight not-italic"> Manjalpur.</em>
              </h2>
            </div>
            <span className="google-pill">Google · 5.0 ★</span>
          </div>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-5 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-3">
            <blockquote>
              <p className="font-[family-name:var(--font-display)] italic text-2xl md:text-3xl text-[var(--color-forest)] leading-snug">
                &ldquo;{featured.text}&rdquo;
              </p>
              <footer className="mt-8">
                <cite className="not-italic text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)]">
                  {featured.name}
                </cite>
                <p className="mt-1 text-xs tracking-[0.12em] uppercase text-[var(--color-muted)]">
                  {featured.location}
                </p>
              </footer>
            </blockquote>
          </Reveal>

          <div className="lg:col-span-2 flex flex-col gap-4">
            {secondary.map((r, i) => (
              <Reveal key={r.name} delay={i * 80}>
                <article className="card-hover border border-[var(--border)] rounded-sm p-6 md:p-7 bg-[var(--card)]">
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <p className="mt-5 text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-charcoal)]">
                    {r.name}
                  </p>
                  <p className="text-[10px] tracking-[0.1em] uppercase text-[var(--color-muted)]">
                    {r.location}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
