import { useEffect, useRef } from "react";
import { images } from "@/lib/images";
import { ChapterBridge } from "./ChapterBridge";

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden isolate">
        <div
          ref={bgRef}
          className="parallax-bg absolute inset-[-12%] bg-cover bg-center"
          style={{
            backgroundImage: `url(${images.heroBg})`,
          }}
          role="img"
          aria-label="Modern dental clinic interior"
        />
        <div className="absolute inset-0 pointer-events-none hero-overlay" aria-hidden="true" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 md:px-10 pb-16 md:pb-24 pt-28 md:pt-36">
        <div className="hero-copy max-w-3xl">
          <ChapterBridge>Your journey to a confident smile starts here.</ChapterBridge>

          <p className="eyebrow hero-stagger-location text-[var(--color-forest)]">
            Vadodara · Manjalpur
          </p>

          <h1 className="headline-xl hero-stagger-line1 mt-4 text-[var(--color-charcoal)] leading-[1.08]">
            Dentistry with quiet
            <br />
            <em className="text-highlight not-italic">confidence.</em>
          </h1>

          <p className="mt-8 max-w-xl text-base md:text-lg text-[var(--color-charcoal)]/85 leading-relaxed hero-stagger-sub">
            Advanced implants, painless procedures, and a calm clinic experience — trusted by
            families across Vadodara for over fifteen years.
          </p>

          <p
            className="mt-3 text-sm text-[var(--color-charcoal)]/70 hero-stagger-guj"
            lang="gu"
          >
            સંજીવની દાંતનું દવાખાનું અને ઇમ્પ્લાન્ટ કેન્દ્ર
          </p>

          <div className="mt-10 flex flex-wrap gap-4 hero-stagger-cta">
            <a href="#booking" className="btn-primary">
              Book Appointment →
            </a>
            <a href="#teeth-test" className="btn-teeth-test">
              Test your teeth — Free
            </a>
            <a
              href="tel:09427409241"
              className="btn-outline border-[var(--color-charcoal)]/25 bg-[var(--color-parchment)]/90 text-[var(--color-charcoal)]"
            >
              094274 09241
            </a>
          </div>

          <div className="mt-14 flex flex-wrap items-baseline gap-8 hero-stagger-stats border-t border-[var(--color-charcoal)]/15 pt-8">
            <div>
              <div className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-[var(--color-charcoal)]">
                5.0
              </div>
              <div className="mt-1 text-xs tracking-widest uppercase text-[var(--color-charcoal)]/65 font-semibold">
                Google rating
              </div>
            </div>
            <div className="w-px h-12 bg-[var(--color-charcoal)]/15" aria-hidden="true" />
            <div>
              <div className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-[var(--color-charcoal)]">
                720+
              </div>
              <div className="mt-1 text-xs tracking-widest uppercase text-[var(--color-charcoal)]/65 font-semibold">
                Patient reviews
              </div>
            </div>
            <div className="w-px h-12 bg-[var(--color-charcoal)]/15 hidden sm:block" aria-hidden="true" />
            <div className="hidden sm:block">
              <div className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-[var(--color-charcoal)]">
                9 PM
              </div>
              <div className="mt-1 text-xs tracking-widest uppercase text-[var(--color-charcoal)]/65 font-semibold">
                Open daily
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
