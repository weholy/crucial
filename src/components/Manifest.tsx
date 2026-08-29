import { useRef } from 'react';
import { gsap, SplitText } from '../lib/gsap';
import { useIso } from '../lib/hooks';

const line = 'Полировка, керамика, плёнка и салон. Работаем в одном помещении, показываем каждый этап и принимаем работу вместе с вами.';

export function Manifest() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useIso(() => {
    const el = text.current;
    if (!el) return;
    const split = new SplitText(el, { type: 'words' });
    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 1 });
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.4,
          scrollTrigger: { trigger: root.current, start: 'top 72%', end: 'bottom 62%', scrub: 0.5 },
        },
      );
    }, root);
    return () => {
      ctx.revert();
      split.revert();
    };
  }, []);

  return (
    <section ref={root} className="edge bay">
      <p
        ref={text}
        className="display max-w-4xl text-[clamp(1.5rem,4vw,3rem)] leading-[1.18]"
        style={{ opacity: 0 }}
      >
        {line}
      </p>
    </section>
  );
}
