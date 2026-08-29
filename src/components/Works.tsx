import { useRef } from 'react';
import { gsap } from '../lib/gsap';
import { useIso, useMediaQuery } from '../lib/hooks';
import { works } from '../data/studio';
import { media } from '../data/media';

export function Works() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery('(min-width: 900px)');

  useIso(() => {
    if (!desktop || !section.current || !track.current) return;
    const el = track.current;

    const ctx = gsap.context(() => {
      const distance = () => el.scrollWidth - window.innerWidth + 96;
      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [desktop]);

  return (
    <section ref={section} id="works" className="relative bg-void py-[clamp(3.5rem,7vw,6rem)] lg:h-[100svh] lg:overflow-hidden lg:py-0">
      <div className="flex h-full flex-col justify-center">
        <div className="edge">
          <span className="eyebrow">Из студии</span>
          <h2 className="display mt-4 max-w-xl text-[clamp(1.8rem,4.4vw,3.4rem)]">
            Машины, которые <span className="text-volt">уехали</span> отсюда
          </h2>
        </div>

        <div
          ref={track}
          className="mt-8 flex gap-4 overflow-x-auto pl-[var(--gutter)] pb-4 lg:mt-12 lg:gap-6 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {works.map((work) => {
            const asset = media[work.image as keyof typeof media];
            return (
              <figure
                key={work.image}
                data-card
                className="relative shrink-0 overflow-hidden rounded-2xl"
                style={{ width: 'clamp(260px, 78vw, 460px)' }}
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={asset.src}
                    srcSet={asset.srcSet}
                    sizes="(max-width: 900px) 78vw, 460px"
                    alt={asset.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="absolute inset-0 bg-gradient-to-t from-void/85 via-void/10 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <span className="display text-[clamp(1.1rem,2vw,1.5rem)] text-chalk">{work.car}</span>
                  <span className="max-w-[10rem] text-right text-[0.72rem] font-medium text-ash">{work.job}</span>
                </figcaption>
              </figure>
            );
          })}
          <div className="hidden w-[var(--gutter)] shrink-0 lg:block" />
        </div>
      </div>
    </section>
  );
}
