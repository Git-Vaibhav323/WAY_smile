import { useCallback, useEffect, useRef, useState } from "react";
import { images } from "@/lib/images";
import { Reveal } from "./Reveal";

const galleryImages = [
  { src: images.smile2, alt: "Confident patient smile after treatment", tall: true },
  { src: images.smile1, alt: "Natural bright smile", tall: false },
  { src: images.clinic, alt: "Modern clinic interior", tall: true },
  { src: images.smile4, alt: "Happy senior patient", tall: false },
  { src: images.smile3, alt: "Youthful healthy smile", tall: true },
  { src: images.equipment, alt: "Precision dental equipment", tall: false },
];

export function Gallery() {
  const [pos, setPos] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, x)));
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (dragging.current) updatePos(e.clientX);
    };
    const stopDrag = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
    };
  }, [updatePos]);

  return (
    <section id="gallery" className="section-pad bg-[var(--color-charcoal)] text-[var(--color-parchment)] relative">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="chapter-bridge chapter-bridge--light">Smiles we&apos;ve transformed.</p>
          <p className="eyebrow text-[var(--color-gold)]">Gallery</p>
          <h2 className="headline-lg mt-3 text-[var(--color-parchment)]">
            Real results,
            <em className="text-highlight not-italic"> real patients.</em>
          </h2>
        </Reveal>

        <Reveal className="mt-14 md:mt-20">
          <div
            ref={sliderRef}
            className="ba-slider relative w-full aspect-[16/10] md:aspect-[21/9] overflow-hidden rounded-sm cursor-ew-resize select-none touch-none bg-[var(--color-charcoal)]"
            onPointerDown={(e) => {
              dragging.current = true;
              sliderRef.current?.setPointerCapture(e.pointerId);
              updatePos(e.clientX);
            }}
            role="img"
            aria-label="Before and after smile comparison. Drag to compare."
          >
            <img
              src={images.after}
              alt=""
              width={1400}
              height={600}
              loading="eager"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover ba-slider-img"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src={images.before}
                alt=""
                width={1400}
                height={600}
                loading="eager"
                decoding="async"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover ba-slider-img"
              />
            </div>

            <span className="ba-slider-label ba-slider-label--before">Before</span>
            <span className="ba-slider-label ba-slider-label--after">After</span>

            <div
              className="absolute inset-y-0 w-0.5 bg-[var(--color-gold)] z-10"
              style={{ left: `${pos}%` }}
              aria-hidden="true"
            />
            <div
              className="ba-slider-handle"
              style={{ left: `${pos}%` }}
              aria-hidden="true"
            >
              ⇆
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-[var(--color-parchment)]/60 tracking-wide">
            Drag to compare
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {galleryImages.map((img, i) => (
            <Reveal
              key={`${img.src}-${i}`}
              delay={i * 50}
              className={`overflow-hidden rounded-sm ${img.tall ? "row-span-2" : ""}`}
            >
              <figure className="group relative h-full w-full overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={600}
                  height={img.tall ? 800 : 400}
                  className="h-full w-full object-cover img-editorial"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
