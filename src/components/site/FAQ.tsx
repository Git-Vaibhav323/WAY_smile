import { useEffect, useState } from "react";
import { ChapterBridge } from "./ChapterBridge";
import { Reveal } from "./Reveal";

const teethTestSteps = [
  "Call 094274 09241 or walk in during clinic hours (9 AM – 9 PM) — no appointment fee for the screening.",
  "Reception registers you and notes your medical history, allergies, and current concerns.",
  "A dentist performs a full visual oral examination — teeth, gums, bite, and soft tissues.",
  "Digital RVG X-ray is taken when needed to check hidden decay, bone level, or infection.",
  "Gum health screening and cavity mapping — we explain every finding in plain language.",
  "You receive a written summary and a suggested treatment plan with transparent cost estimates.",
  "There is no obligation to start treatment — the check-up and consultation remain completely free.",
];

const faqs = [
  {
    id: "teeth-test",
    q: "What is the free Test Your Teeth check-up?",
    a: (
      <>
        <p className="mb-4">
          Our <strong>Test Your Teeth</strong> programme is a complimentary oral health screening
          at Sanjeevani Dental &amp; Implant Centre, Manjalpur. It is designed for anyone who wants
          a clear picture of their dental health before committing to treatment — at no charge.
        </p>
        <p className="mb-3 font-semibold text-[var(--color-charcoal)] text-sm tracking-wide uppercase">
          Procedure — step by step
        </p>
        <ol className="list-decimal list-outside pl-5 space-y-2.5 text-sm md:text-[15px]">
          {teethTestSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </>
    ),
  },
  {
    q: "Who can avail the free teeth test?",
    a: "Adults and children of all ages are welcome. New patients, families visiting for the first time, and anyone due for a routine check-up can use this service. If you have pain, bleeding gums, or a broken tooth, mention it when you arrive so we can prioritise your screening.",
  },
  {
    q: "How long does the free teeth test take?",
    a: "Most screenings take 20–30 minutes. If digital X-rays are required, allow up to 45 minutes. We keep the process unhurried so you have time to ask questions and understand your report.",
  },
  {
    q: "What should I bring for my free dental screening?",
    a: "Bring a valid ID, any previous dental records or X-rays if you have them, and a list of medications you take. Arrive 10 minutes early for registration. Fasting is not required.",
  },
  {
    q: "Are dental treatments at Sanjeevani painless?",
    a: "Yes. We use modern anesthesia, painless injection techniques and gentle handpieces so even root canals and extractions feel comfortable. Most patients describe their visit as relaxing.",
  },
  {
    q: "How much do dental implants cost in Vadodara?",
    a: "Implant costs depend on the brand, bone condition and number of teeth replaced. We offer transparent pricing, EMI options and a free consultation to plan the right solution for your budget.",
  },
  {
    q: "Do you treat children and senior citizens?",
    a: "Absolutely. We are a family clinic — from a toddler's first checkup to full-mouth rehabilitation for seniors, our team is gentle, patient and experienced with every age group.",
  },
  {
    q: "What hygiene and sterilization protocols do you follow?",
    a: "We follow hospital-grade sterilization: autoclaved instruments, single-use disposables, sealed pouches and disinfected chairs between every patient. Your safety is non-negotiable.",
  },
  {
    q: "Do you accept insurance and offer EMI?",
    a: "Yes — we accept most major dental insurance plans and offer 0% EMI on treatments above ₹10,000 through partner cards.",
  },
  {
    q: "How do I book a paid appointment after my free test?",
    a: "Use the Book visit button on this site, call 094274 09241, or speak with our front desk before you leave. We typically confirm treatment appointments within 30 minutes during clinic hours.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const scrollToTeethTest = () => {
      if (window.location.hash === "#teeth-test") {
        setOpen(0);
        const el = document.getElementById("teeth-test");
        if (el) {
          window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
        }
      }
    };
    scrollToTeethTest();
    window.addEventListener("hashchange", scrollToTeethTest);
    return () => window.removeEventListener("hashchange", scrollToTeethTest);
  }, []);

  return (
    <section id="faq" className="section-pad border-t border-[var(--border)]">
      <div className="mx-auto max-w-[900px] px-6 md:px-10">
        <Reveal className="text-center mb-14">
          <ChapterBridge>Questions we hear often.</ChapterBridge>
          <p className="eyebrow">FAQ</p>
          <h2 className="headline-lg mt-3">
            Answered
            <em className="text-highlight not-italic"> honestly.</em>
          </h2>
        </Reveal>

        <div className="divide-y divide-[var(--border)]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const itemId = "id" in f ? f.id : undefined;
            return (
              <Reveal key={f.q} delay={i * 40}>
                <div id={itemId}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-6 text-left py-7 group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-[family-name:var(--font-display)] text-lg md:text-xl pr-4 font-medium text-[var(--color-charcoal)]">
                      {f.q}
                      {itemId === "teeth-test" && (
                        <span className="ml-2 inline-block text-[10px] font-[family-name:var(--font-body)] font-bold tracking-[0.12em] uppercase text-[var(--color-gold)] align-middle">
                          Free
                        </span>
                      )}
                    </span>
                    <span
                      className={`faq-toggle shrink-0 mt-0.5 text-2xl text-[var(--color-muted)] group-hover:text-[var(--color-gold)] ${
                        isOpen ? "is-open text-[var(--color-forest)]" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <div
                    className="faq-accordion"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div>
                      {typeof f.a === "string" ? (
                        <p className="pb-7 text-[var(--color-muted)] leading-relaxed text-sm md:text-[15px] font-[family-name:var(--font-body)]">
                          {f.a}
                        </p>
                      ) : (
                        <div className="pb-7 text-[var(--color-muted)] leading-relaxed font-[family-name:var(--font-body)]">
                          {f.a}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
