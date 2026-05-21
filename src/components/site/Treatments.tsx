import { images } from "@/lib/images";
import { ChapterBridge } from "./ChapterBridge";
import { Reveal } from "./Reveal";

const treatments = [
  {
    title: "Dental Implants",
    desc: "Permanent replacements that look and feel natural.",
    img: images.implant,
    featured: true,
  },
  {
    title: "Root Canal",
    desc: "Painless RCT — often in a single sitting.",
    img: images.equipment,
    featured: false,
  },
  {
    title: "Teeth Whitening",
    desc: "Brighter smile in one professional session.",
    img: images.whitening,
    featured: false,
  },
  {
    title: "Smile Makeover",
    desc: "Veneers, crowns, and aesthetic reshaping.",
    img: images.smile1,
    featured: false,
  },
  {
    title: "Invisible Braces",
    desc: "Clear aligners for discreet straightening.",
    img: images.smile3,
    featured: false,
  },
  {
    title: "Kids Dentistry",
    desc: "Gentle, patient-friendly care for children.",
    img: images.kids,
    featured: false,
  },
];

const featured = treatments[0];
const secondary = treatments.slice(1);

export function Treatments() {
  return (
    <section id="treatments" className="section-pad bg-[var(--secondary)]/60 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <ChapterBridge>Everything your smile needs, under one roof.</ChapterBridge>
          <p className="eyebrow">Treatments</p>
          <h2 className="headline-lg mt-3 max-w-xl">
            Complete care,
            <em className="text-highlight not-italic"> one address.</em>
          </h2>
          <p className="mt-4 text-[var(--color-muted)] max-w-lg text-sm leading-relaxed">
            From everyday cleanings to advanced implants — transparent pricing and EMI options
            on every plan we recommend.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-3 md:gap-4 auto-rows-[minmax(200px,auto)]">
          <Reveal className="lg:col-span-3 lg:row-span-2 h-full">
            <TreatmentTile {...featured} large />
          </Reveal>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4">
            {secondary.map((t, i) => (
              <Reveal key={t.title} delay={i * 50} className="h-full min-h-[200px]">
                <TreatmentTile {...t} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TreatmentTile({
  title,
  desc,
  img,
  large = false,
}: {
  title: string;
  desc: string;
  img: string;
  large?: boolean;
}) {
  return (
    <a
      href="#booking"
      className={`treatment-tile group relative flex flex-col justify-end overflow-hidden rounded-sm bg-[var(--color-charcoal)] h-full w-full ${
        large ? "min-h-[420px] lg:min-h-full" : "min-h-[200px]"
      }`}
    >
      <img
        src={img}
        alt={title}
        loading="lazy"
        width={large ? 900 : 600}
        height={large ? 700 : 400}
        className="absolute inset-0 h-full w-full img-editorial opacity-75 group-hover:opacity-90 transition-opacity duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)] via-[var(--color-charcoal)]/55 to-transparent" />
      <div className="relative p-6 md:p-8">
        <h3
          className={`font-[family-name:var(--font-display)] italic text-white ${
            large ? "text-2xl md:text-3xl" : "text-xl"
          }`}
        >
          {title}
        </h3>
        <p className="mt-1 text-[14px] text-white/75 max-w-[28ch] font-[family-name:var(--font-body)]">
          {desc}
        </p>
        <span className="mt-4 inline-block text-xs font-semibold tracking-widest uppercase text-[var(--color-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Book →
        </span>
      </div>
    </a>
  );
}
