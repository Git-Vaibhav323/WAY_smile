import { images } from "@/lib/images";
import { ChapterBridge } from "./ChapterBridge";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <ChapterBridge>A clinic built on trust, fifteen years in the making.</ChapterBridge>
          <p className="eyebrow">About the clinic</p>
        </Reveal>

        <div className="relative grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mt-6">
          <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[460px] overflow-hidden isolate">
            <Reveal from="left" className="absolute left-0 top-8 w-[58%] max-w-[280px] z-20">
              <figure className="aspect-[3/4] overflow-hidden rounded-sm shadow-[var(--shadow-lift)] -rotate-2">
                <img
                  src={images.aboutPhoto1}
                  alt="Gentle dental care at Sanjeevani Clinic"
                  width={540}
                  height={720}
                  loading="lazy"
                  className="img-editorial h-full w-full"
                />
              </figure>
            </Reveal>

            <Reveal from="left" delay={120} className="absolute right-0 top-0 w-[54%] max-w-[260px] z-10">
              <figure className="aspect-[4/5] overflow-hidden rounded-sm border border-[var(--border)] shadow-[var(--shadow-soft)]">
                <img
                  src={images.aboutPhoto2}
                  alt="Modern dental treatment room"
                  width={520}
                  height={650}
                  loading="lazy"
                  className="img-editorial h-full w-full"
                />
              </figure>
            </Reveal>

            <div
              className="absolute left-[18%] bottom-4 z-0 w-[52%] max-w-[220px] aspect-[4/3] rounded-sm bg-[var(--color-gold)]"
              aria-hidden="true"
            />
            <div className="absolute left-[22%] bottom-8 z-30 px-5 py-4 pointer-events-none">
              <p className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-forest)] leading-none">
                Est. 2009
              </p>
            </div>
          </div>

          <Reveal from="right" delay={80} className="lg:col-span-7">
            <h2 className="headline-lg">
              Where craft meets
              <em className="text-highlight not-italic"> compassion.</em>
            </h2>
            <p className="mt-6 text-[var(--color-muted)] leading-relaxed max-w-lg text-[15px]">
              Sanjeevani Dental Clinic and Implant Centre was built on three promises —
              uncompromising hygiene, advanced technology, and care that feels personal. From
              routine check-ups to full-mouth implant rehabilitation, we walk with you at every
              step.
            </p>
            <blockquote className="mt-10 font-[family-name:var(--font-display)] text-2xl md:text-3xl text-[var(--color-forest)] leading-snug max-w-md">
              &ldquo;We treat every patient like family.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm text-[var(--color-muted)]" lang="gu">
              આધુનિક ટેકનોલોજી સાથે પરિવાર જેવી હૂંફ
            </p>
            <a href="#booking" className="btn-outline mt-8 inline-flex">
              Meet our team
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
