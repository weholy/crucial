import { useRef } from 'react';
import { gsap, SplitText } from '../lib/gsap';
import { useIso } from '../lib/hooks';
import { studio, works } from '../data/studio';
import { media } from '../data/media';
import { Cta } from './ui/Cta';

const strip = ['porsche', 'range-rover', 'bmw-x7', 'merc-matte', 'suv-green'] as const;

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useIso(() => {
    if (!ready || !root.current || !title.current) return;
    const split = new SplitText(title.current, { type: 'lines', mask: 'lines' });

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'out-expo' } })
        .set(title.current, { opacity: 1 })
        .from(split.lines, { yPercent: 112, duration: 1.15, stagger: 0.1 }, 0)
        .from('[data-h-fade]', { opacity: 0, y: 16, duration: 0.9, stagger: 0.08 }, 0.4)
        .fromTo(
          '[data-h-photo]',
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'io' },
          0.25,
        )
        .from('[data-h-photo] img', { scale: 1.25, duration: 1.6, ease: 'out-expo' }, 0.25)
        .from('[data-h-strip] > *', { yPercent: 60, opacity: 0, duration: 0.8, stagger: 0.07 }, 0.7);
    }, root);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [ready]);

  return (
    <section ref={root} id="hero" className="relative flex min-h-[100svh] flex-col edge pt-28 pb-6 sm:pt-32">
      <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <span data-h-fade className="eyebrow">
            {studio.tagline}
          </span>

          <h1
            ref={title}
            className="display mt-6 text-[clamp(2.5rem,7.6vw,5.6rem)] leading-[1]"
            style={{ opacity: 0 }}
          >
            Полировка, керамика
            <br />
            и плёнка.
            <br />
            <span className="text-volt">Без спешки.</span>
          </h1>

          <p data-h-fade className="mt-7 max-w-md text-[1rem] leading-relaxed text-ash">
            Смотрим кузов при студийном свете, замеряем лак, показываем что и зачем. Работу принимаете вы сами — вместе с мастером.
          </p>

          <span data-h-fade className="mt-6 block text-[0.85rem] text-slate">
            Рейтинг 5,0 · 88 оценок · «Хорошее место 2026»
          </span>

          <div data-h-fade className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Cta href={studio.telegram} external>
              Записаться в Telegram
            </Cta>
            <a href="#works" className="group inline-flex items-center gap-2 text-sm text-ash transition-colors hover:text-chalk">
              Смотреть работы
              <span className="inline-block transition-transform duration-500 group-hover:translate-y-1">↓</span>
            </a>
          </div>
        </div>

        <div
          data-h-photo
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] sm:aspect-[16/11] lg:aspect-auto lg:h-[min(64vh,34rem)]"
        >
          <img
            src={media['polish-drama'].src}
            srcSet={media['polish-drama'].srcSet}
            sizes="(max-width: 1024px) 100vw, 45vw"
            alt={media['polish-drama'].alt}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
        </div>
      </div>

      <div data-h-strip className="mt-7 flex gap-3 overflow-hidden">
        {strip.map((key, i) => {
          const asset = media[key];
          const work = works.find((w) => w.image === key);
          return (
            <div
              key={key}
              className={`relative h-14 shrink-0 overflow-hidden rounded-lg sm:h-16 ${i > 2 ? 'hidden sm:block' : ''}`}
              style={{ width: 'clamp(110px, 20vw, 180px)' }}
            >
              <img src={asset.src} srcSet={asset.srcSet} sizes="180px" alt={asset.alt} className="h-full w-full object-cover" />
              <span className="absolute bottom-1 left-2 text-[0.6rem] font-semibold text-chalk/90">{work?.car}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
