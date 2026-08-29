import { useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { useIso } from '../lib/hooks';
import { packages, priceGroups, studio } from '../data/studio';
import { Reveal } from './ui/Reveal';

export function Prices() {
  const [tab, setTab] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const group = priceGroups[tab];

  useIso(() => {
    const wrap = tabsRef.current;
    const p = pill.current;
    if (!wrap || !p) return;
    const btn = wrap.querySelectorAll('button')[tab] as HTMLElement;
    if (!btn) return;
    gsap.to(p, { x: btn.offsetLeft, width: btn.offsetWidth, duration: 0.5, ease: 'io' });
  }, [tab]);

  useIso(() => {
    const el = list.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('li', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.03, ease: 'out-expo' });
    }, el);
    return () => ctx.revert();
  }, [tab]);

  return (
    <section id="prices" className="relative bg-void edge bay">
      <Reveal className="max-w-2xl">
        <span className="eyebrow">Прайс</span>
        <h2 className="display mt-4 text-[clamp(1.8rem,4.4vw,3.4rem)]">Пакеты и отдельные услуги</h2>
      </Reveal>

      <Reveal delay={0.05} className="mt-[clamp(2.5rem,5vw,4rem)]">
        <ul className="border-t border-hair">
          {packages.map((p) => (
            <li key={p.title}>
              <a
                href={studio.telegram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 border-b border-hair py-5 transition-[padding] duration-300 hover:pl-3 sm:py-6"
              >
                <span className="display flex-1 text-[clamp(1.15rem,2.6vw,1.9rem)] transition-colors duration-300 group-hover:text-volt">
                  {p.title}
                </span>
                <span className="hidden h-px flex-1 self-center bg-hair sm:block" />
                <span className="text-[clamp(1rem,2vw,1.35rem)] font-semibold tabular-nums text-ash">
                  от {p.price} ₽
                </span>
                <span className="text-volt opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden>
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-md text-[0.85rem] leading-relaxed text-slate">
          Пакет — это набор работ под конкретную машину. Что войдёт, решаем на осмотре или в Telegram.
        </p>
      </Reveal>

      <div className="mt-[clamp(2.5rem,5vw,4rem)]">
        <div ref={tabsRef} className="relative flex flex-wrap gap-1 self-start rounded-full border border-hair p-1">
          <span ref={pill} className="absolute left-0 top-1 bottom-1 rounded-full bg-volt" style={{ width: 0 }} aria-hidden />
          {priceGroups.map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setTab(i)}
              className={`relative z-10 rounded-full px-5 py-2.5 text-[0.85rem] font-semibold transition-colors duration-300 ${
                tab === i ? 'text-void' : 'text-ash hover:text-chalk'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <ul ref={list} className="mt-8 grid gap-x-[clamp(2rem,5vw,5rem)] md:grid-cols-2">
          {group.rows.map((row, i) => (
            <li key={`${group.id}-${i}`} className="flex items-baseline gap-4 border-b border-hair/70 py-3.5 last:border-b-0">
              <span className="text-[0.95rem] text-chalk">{row.title}</span>
              <span className="h-px flex-1 self-center bg-hair" />
              <span className="text-[0.95rem] font-semibold whitespace-nowrap tabular-nums text-ash">от {row.price} ₽</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
