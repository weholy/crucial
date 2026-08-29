import { useRef } from 'react';
import { gsap } from '../lib/gsap';
import { useIso } from '../lib/hooks';
import { facts } from '../data/studio';
import { Img } from './ui/Img';
import { Reveal } from './ui/Reveal';

const tiles: { name: string; className: string }[] = [
  { name: 'studio-interior', className: 'col-span-2 row-span-2 aspect-[4/3]' },
  { name: 'master-portrait', className: 'col-span-1 aspect-[3/4]' },
  { name: 'headlight', className: 'col-span-1 aspect-[3/4]' },
  { name: 'led-reflections', className: 'col-span-1 aspect-square' },
  { name: 'interior-merc', className: 'col-span-1 aspect-square' },
];

export function Studio() {
  const root = useRef<HTMLElement>(null);

  useIso(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-tile]').forEach((tile) => {
        gsap.fromTo(
          tile,
          { clipPath: 'inset(10% 10% 10% 10%)', opacity: 0.35 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.2,
            ease: 'out-expo',
            scrollTrigger: { trigger: tile, start: 'top 88%' },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="studio" className="relative bg-surface edge bay">
      <Reveal className="max-w-2xl">
        <span className="eyebrow">Студия</span>
        <h2 className="display mt-4 text-[clamp(1.8rem,4.4vw,3.4rem)]">Ясенево, Новоясеневский проспект</h2>
        <p className="mt-5 text-[0.92rem] leading-relaxed text-ash">
          {facts.map(([k, v], i) => (
            <span key={k}>
              {i > 0 && <span className="px-2.5 text-hair">·</span>}
              <span className="text-chalk">{k}</span> {v}
            </span>
          ))}
        </p>
      </Reveal>

      <div className="mt-[clamp(2.5rem,5vw,4rem)] grid auto-rows-auto grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {tiles.map((tile) => (
          <div key={tile.name} data-tile className={`overflow-hidden rounded-xl ${tile.className}`}>
            <Img
              name={tile.name as never}
              sizes="(max-width: 640px) 50vw, 25vw"
              className="h-full w-full"
              imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.06]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
