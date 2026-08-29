import { useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { getLenis, useIso } from '../lib/hooks';
import { studio, sections } from '../data/studio';

export function Nav({ ready }: { ready: boolean }) {
  const bar = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useIso(() => {
    if (!ready || !bar.current) return;
    const ctx = gsap.context(() => {
      gsap.from(bar.current, { y: -20, opacity: 0, duration: 1, delay: 0.15 });
    }, bar);
    return () => ctx.revert();
  }, [ready]);

  useIso(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useIso(() => {
    const el = panel.current;
    if (!el) return;
    if (open) {
      gsap.set(el, { display: 'flex' });
      gsap
        .timeline()
        .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'io' })
        .from('[data-mi]', { y: 40, opacity: 0, duration: 0.65, stagger: 0.06, ease: 'out-expo' }, 0.28)
        .from('[data-mf]', { opacity: 0, duration: 0.5 }, 0.5);
      getLenis()?.stop();
    } else {
      gsap.to(el, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.6,
        ease: 'io',
        onComplete: () => gsap.set(el, { display: 'none' }),
      });
      getLenis()?.start();
    }
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => {
      const t = document.getElementById(id);
      if (t) getLenis()?.scrollTo(t, { offset: -70, duration: 1.3 });
    }, 360);
  };

  return (
    <>
      <div
        ref={bar}
        className={`fixed inset-x-0 top-0 z-[110] flex items-center justify-between edge py-4 transition-colors duration-500 sm:py-5 ${
          solid && !open ? 'bg-void/80 backdrop-blur-xl' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => (open ? setOpen(false) : getLenis()?.scrollTo(0, { duration: 1.2 }))}
          className="display text-[1.05rem] tracking-tight sm:text-[1.2rem]"
        >
          Crucial<span className="text-volt">.</span>
        </button>

        <div className="flex items-center gap-5 sm:gap-8">
          <a
            href={studio.telegram}
            target="_blank"
            rel="noreferrer"
            className="hidden text-[0.9rem] font-semibold text-ash transition-colors hover:text-chalk sm:block"
          >
            @{studio.tgHandle}
          </a>

          <button
            type="button"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="group relative z-[112] py-1 text-[0.92rem] font-semibold"
          >
            <span className="relative block h-[1.15rem] overflow-hidden">
              <span
                className="block transition-transform duration-[520ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
                style={{ transform: open ? 'translateY(-100%)' : 'translateY(0)' }}
              >
                Меню
              </span>
              <span
                className="absolute inset-x-0 top-full block transition-transform duration-[520ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
                style={{ transform: open ? 'translateY(-100%)' : 'translateY(0)' }}
              >
                Закрыть
              </span>
            </span>
            <span className="mt-0.5 block h-[1.5px] w-full origin-left scale-x-100 bg-chalk transition-transform duration-500 group-hover:scale-x-0" />
            <span className="absolute bottom-0 left-0 block h-[1.5px] w-full origin-right scale-x-0 bg-volt transition-transform delay-200 duration-500 group-hover:scale-x-100" />
          </button>
        </div>
      </div>

      <div
        ref={panel}
        className="fixed inset-0 z-[109] hidden flex-col justify-between bg-surface edge pt-24 pb-10 sm:pt-28"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <nav className="mt-auto flex flex-col">
          {sections.map((s, i) => (
            <button
              key={s.id}
              data-mi
              type="button"
              onClick={() => go(s.id)}
              className="display group flex items-baseline gap-5 border-b border-hair py-4 text-left text-[clamp(2rem,7vw,4.25rem)] transition-colors duration-300 hover:text-volt"
            >
              <span className="text-[0.9rem] font-semibold text-volt transition-colors">
                {String(i + 1).padStart(2, '0')}
              </span>
              {s.label}
            </button>
          ))}
        </nav>

        <div data-mf className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[0.8rem] font-semibold text-slate">Студия</span>
            <span className="mt-2 block text-sm text-ash">{studio.address}</span>
            <span className="mt-1 block text-sm text-slate">{studio.hours}</span>
          </div>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
            <a href={studio.telegram} target="_blank" rel="noreferrer" className="display text-[1.15rem] text-chalk">
              @{studio.tgHandle}
            </a>
            <a href={studio.whatsapp} target="_blank" rel="noreferrer" className="text-sm text-ash underline-offset-4 hover:underline">
              WhatsApp
            </a>
            <a href={studio.phoneHref} className="text-sm text-ash tabular-nums underline-offset-4 hover:underline">
              {studio.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
