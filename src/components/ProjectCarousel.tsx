"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export default function ProjectCarousel() {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const startX = useRef<number | null>(null);
  const n = projects.length;
  const go = (k: number) => setI((k + n) % n);

  useEffect(() => {
    if (hover || focus || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((i + 1) % n), 4500);
    return () => clearTimeout(t);
  }, [i, hover, focus, n]);

  return (
    <div
      aria-roledescription="carousel" aria-label="Projects"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => setFocus(e.target.matches(":focus-visible"))}
      onBlur={() => setFocus(false)}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
        startX.current = null;
      }}
    >
      <div className="overflow-hidden rounded-2xl">
        <div className="flex transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `translateX(-${i * 100}%)` }}>
          {projects.map((p, k) => (
            <article key={p.title} inert={k !== i} className="w-full shrink-0">
              <div className="group grid h-full overflow-hidden rounded-2xl border border-mute/20 bg-card md:grid-cols-2">
                <div className="relative grid min-h-52 place-items-center overflow-hidden bg-brand/20">
                  {p.image
                    ? <Image src={p.image} alt={`${p.title} screenshot`} fill className="object-cover transition-transform group-hover:scale-105" />
                    : <span className="px-4 text-center text-3xl font-bold text-mint">{p.title}</span>}
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-mint">{p.label}</p>
                  <h3 className="mt-1 text-2xl font-bold">{p.title}</h3>
                  <p className="mt-3 text-mute">{p.text}</p>
                  <ul className="mt-3 list-disc pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <p className="mt-4 text-mute">{p.tech.join(", ")}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a className="btn" href={p.live} target="_blank" rel="noopener">Live demo</a>
                    {p.github && <a className="btn-line" href={p.github} target="_blank" rel="noopener">GitHub</a>}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button className="btn-line !p-2" onClick={() => go(i - 1)} aria-label="Previous project"><ChevronLeft /></button>
        {projects.map((p, k) => (
          <button key={p.title} onClick={() => go(k)} aria-label={`Show ${p.title}`} aria-current={k === i}
            className={cn("h-3 rounded-full", k === i ? "w-8 bg-brand" : "w-3 bg-mute/50")} />
        ))}
        <button className="btn-line !p-2" onClick={() => go(i + 1)} aria-label="Next project"><ChevronRight /></button>
      </div>
    </div>
  );
}
