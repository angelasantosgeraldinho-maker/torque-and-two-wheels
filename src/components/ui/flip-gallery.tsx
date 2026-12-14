import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useCallback, useEffect, useRef, useState } from "react";

gsap.registerPlugin(Flip, useGSAP);

export type FlipItem = { src: string; alt: string; title: string; note?: string };

type Props = {
  items: FlipItem[];
  interval?: number;
  duration?: number;
  className?: string;
};

const RING = 2 * Math.PI * 15;

export function FlipGallery({ items, interval = 4.5, duration = 0.9, className = "" }: Props) {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const count = items.length;
  const [view, setView] = useState({ active: 0, slots: items.map((_, i) => i).slice(1) });
  const [label, setLabel] = useState(0);
  const words = useRef<gsap.core.Timeline | null>(null);
  const placed = useRef(view);
  const { active, slots } = view;

  const placeOf = (index: number, currentView: typeof view) => {
    const selector =
      index === currentView.active
        ? "[data-viewer]"
        : `[data-slot="${currentView.slots.indexOf(index)}"]`;
    const place = root.current?.querySelector<HTMLElement>(selector);
    if (!place) throw new Error("Gallery destination is unavailable");
    return place;
  };
  const frames = () => gsap.utils.toArray<HTMLElement>("[data-frame]", root.current);

  const settle = useCallback(() => {
    if (!root.current) return;
    frames().forEach((frame, index) =>
      Flip.fit(frame, placeOf(index, placed.current), { scale: false }),
    );
  }, []);

  useEffect(() => {
    settle();
    if (!root.current) return;
    const observer = new ResizeObserver(settle);
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [settle]);

  const show = useCallback(
    (target: number) => {
      const to = ((target % count) + count) % count;
      if (to === active || busy.current) return;
      setView((current) => ({
        active: to,
        slots: current.slots.map((slot) => (slot === to ? current.active : slot)),
      }));
    },
    [active, count],
  );

  useEffect(() => {
    if (!root.current || placed.current.active === view.active) return;
    const from = placed.current.active;
    placed.current = view;
    const allFrames = frames();
    const incoming = allFrames[view.active];
    const outgoing = allFrames[from];
    if (!incoming || !outgoing) return;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => setLabel(view.active));
      settle();
      return;
    }
    busy.current = true;
    gsap.set(incoming, { zIndex: 3 });
    gsap.set(outgoing, { zIndex: 2 });
    Flip.fit(outgoing, placeOf(from, view), {
      scale: false,
      duration,
      ease: "power3.inOut",
    });
    Flip.fit(incoming, placeOf(view.active, view), {
      scale: false,
      duration,
      ease: "power3.inOut",
      onComplete: () => {
        busy.current = false;
        gsap.set(allFrames, { zIndex: 1 });
      },
    });

    const lines = caption.current ? Array.from(caption.current.children) : [];
    words.current?.kill();
    words.current = gsap
      .timeline()
      .to(lines, { yPercent: -50, opacity: 0, duration: 0.25, ease: "power2.in", stagger: 0.03 })
      .add(() => setLabel(view.active))
      .fromTo(
        lines,
        { yPercent: 60, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.06,
          immediateRender: false,
        },
        "+=0.15",
      );
  }, [view, duration, settle]);

  const timer = useRef<gsap.core.Tween | null>(null);
  const paused = useRef({ hover: false, away: false });
  const started = useRef(false);
  useGSAP(
    () => {
      if (!ring.current) return;
      if (!interval || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(ring.current, { strokeDashoffset: RING });
        return;
      }
      timer.current = gsap.fromTo(
        ring.current,
        { strokeDashoffset: RING },
        {
          strokeDashoffset: 0,
          duration: interval,
          ease: "none",
          delay: started.current ? duration * 0.6 : 0,
          onComplete: () => show(active + 1),
        },
      );
      started.current = true;
      if (paused.current.hover || paused.current.away) timer.current.pause();
      return () => timer.current?.kill();
    },
    { dependencies: [active, interval, show], revertOnUpdate: true },
  );

  const hold = () => {
    const state = paused.current;
    if (state.hover || state.away) timer.current?.pause();
    else timer.current?.resume();
  };

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      paused.current.away = !entry.isIntersecting;
      hold();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const nudge = (slot: number, on: boolean) => {
    const itemIndex = slots[slot];
    if (itemIndex === undefined) return;
    const image = frames()[itemIndex]?.firstElementChild;
    if (image) gsap.to(image, { scale: on ? 1.06 : 1, duration: 0.7, ease: "power3.out" });
  };

  const item = items[label];
  const activeItem = items[active];
  const pad = (value: number) => String(value).padStart(2, "0");
  const control =
    "cursor-pointer transition-opacity duration-300 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

  if (!item || !activeItem || count < 2) return null;

  return (
    <section
      ref={root}
      aria-roledescription="carrossel"
      aria-label="Veículos em destaque"
      onPointerEnter={() => { paused.current.hover = true; hold(); }}
      onPointerLeave={() => { paused.current.hover = false; hold(); }}
      onFocus={() => { paused.current.hover = true; hold(); }}
      onBlur={() => { paused.current.hover = false; hold(); }}
      className={`relative grid gap-3 lg:grid-cols-[minmax(0,1fr)_calc(70svh_*_0.725_+_1.2vw)] lg:gap-0 ${className}`}
    >
      <div data-viewer className="relative aspect-[4/5] w-full bg-muted sm:aspect-[4/3] lg:aspect-auto lg:h-[70svh]">
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end image-shade p-[clamp(16px,2vw,28px)] text-overlay">
          <div className="flex items-end justify-between gap-6">
            <div ref={caption} className="min-w-0 overflow-hidden">
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.02] font-medium tracking-[-0.03em]">{item.title}</p>
              {item.note && <p className="mt-1.5 text-sm leading-5 text-overlay/70">{item.note}</p>}
            </div>
            <div className="pointer-events-auto flex shrink-0 items-center gap-4 text-sm leading-5">
              <button type="button" onClick={() => show(active - 1)} className={`${control} lg:hidden`} aria-label="Veículo anterior">Anterior</button>
              <div className="relative grid size-11 place-items-center">
                <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
                  <circle ref={ring} cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING} />
                </svg>
                <span className="text-xs tabular-nums" aria-hidden="true">{pad(active + 1)}</span>
              </div>
              <button type="button" onClick={() => show(active + 1)} className={`${control} lg:hidden`} aria-label="Próximo veículo">Próximo</button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:flex lg:h-[70svh]">
        <div className="hidden flex-1 items-end justify-center gap-6 text-sm leading-5 lg:flex">
          <button type="button" onClick={() => show(active - 1)} className={control}>Anterior</button>
          <button type="button" onClick={() => show(active + 1)} className={control}>Próximo</button>
        </div>
        <ul className="grid grid-cols-4 gap-2 lg:h-full lg:w-[calc((70svh_-_2.4vw)/4*4/3*1.1)] lg:shrink-0 lg:grid-cols-1 lg:grid-rows-4 lg:gap-[0.8vw]">
          {slots.map((itemIndex, slot) => {
            const slotItem = items[itemIndex];
            if (!slotItem) return null;
            return (
              <li key={slot} className="lg:min-h-0">
                <button
                  type="button"
                  data-slot={slot}
                  onClick={() => show(itemIndex)}
                  onPointerEnter={() => nudge(slot, true)}
                  onPointerLeave={() => nudge(slot, false)}
                  aria-label={`Mostrar ${slotItem.title}`}
                  className="relative block aspect-square w-full cursor-pointer bg-muted outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary lg:aspect-auto lg:h-full"
                />
              </li>
            );
          })}
        </ul>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {items.map((galleryItem, index) => (
          <div key={`${galleryItem.src}-${index}`} data-frame className="absolute top-0 left-0 z-[1] overflow-hidden">
            <img src={galleryItem.src} alt="" loading="lazy" className="size-full object-cover" />
          </div>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {activeItem.title}, {active + 1} de {count}. {activeItem.alt}
      </p>
    </section>
  );
}
