import { ChapterBridge } from "./ChapterBridge";
import { Reveal } from "./Reveal";

export function Booking() {
  return (
    <section id="booking" className="relative bg-[var(--color-parchment)]">
      <div className="cta-separator" aria-hidden="true" />
      <div className="section-pad pt-0">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 text-center">
          <Reveal>
            <ChapterBridge>Your next step.</ChapterBridge>
            <h2 className="headline-lg text-[var(--color-charcoal)]">
              Ready for your best smile?
            </h2>
            <p className="mt-5 text-[var(--color-muted)] text-[15px] leading-relaxed max-w-md mx-auto font-[family-name:var(--font-body)]">
              Book a consultation at our Manjalpur clinic — open till 9 PM, seven days a week.
              Most appointments are confirmed within 30 minutes.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href="#contact" className="btn-primary">
                Book Appointment →
              </a>
              <a href="tel:09427409241" className="btn-outline">
                094274 09241
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
