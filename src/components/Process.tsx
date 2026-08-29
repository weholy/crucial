import { useRef } from 'react';
import { gsap } from '../lib/gsap';
import { useIso } from '../lib/hooks';
import { process } from '../data/studio';
import { Img } from './ui/Img';
import { Reveal } from './ui/Reveal';

export function Process() {
  const root = useRef<HTMLElement>(null);

  useIso(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-step-photo]').forEach((photo) => {
        gsap.fromTo(
          photo,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.3,
            ease: 'io',
            scrollTrigger: { trigger: photo, start: 'top 82%' },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="process" className="relative bg-surface edge bay">
      <Reveal className="max-w-2xl">
        <span className="eyebrow">Как это устроено</span>
        <h2 className="display mt-4 text-[clamp(1.8rem,4.4vw,3.4rem)]">От осмотра до финальной приёмки</h2>
      </Reveal>

      <div className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-col gap-[clamp(2rem,4.5vw,3.5rem)]">
        {process.map((step) => (
          <div key={step.n} className="grid items-center gap-5 md:grid-cols-[minmax(0,38%)_1fr] md:gap-10">
            <div data-step-photo className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Img name={step.image as never} sizes="(max-width: 768px) 100vw, 38vw" className="h-full w-full" parallax={5} />
            </div>
            <Reveal className="flex items-start gap-5">
              <span className="display text-[clamp(1.6rem,3vw,2.4rem)] leading-none text-hair">{step.n}</span>
              <div>
                <h3 className="display text-[clamp(1.2rem,2.4vw,1.7rem)]">{step.title}</h3>
                <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ash">{step.text}</p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
