import { useEffect, useRef, useState } from "react";

const items = [
  { value: 720, suffix: "+", label: "Reviews" },
  { value: 10000, suffix: "+", label: "Smiles treated" },
  { value: 15, suffix: "+", label: "Years" },
  { value: 100, suffix: "%", label: "Sterilized" },
];

function useCounter(target: number, active: boolean, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return val;
}

function Stat({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const v = useCounter(value, active);
  const display = value >= 1000 ? `${(v / 1000).toFixed(v >= value ? 0 : 1)}k` : String(v);
  return (
    <div className="text-center px-4 py-2">
      <div className="font-display text-3xl md:text-4xl tabular-nums">
        {display}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className="mt-1 text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function Counters() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-8 grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
        {items.map((it) => (
          <Stat key={it.label} {...it} active={active} />
        ))}
      </div>
    </div>
  );
}
