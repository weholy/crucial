import { useRef, type ElementType, type ReactNode } from 'react';
import { gsap } from '../../lib/gsap';
import { useIso } from '../../lib/hooks';

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  y?: number;
  start?: string;
};

export function Reveal({ children, as: Tag = 'div', className = '', delay = 0, y = 26, start = 'top 85%' }: Props) {
  const ref = useRef<HTMLElement>(null);

  useIso(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.15, delay, scrollTrigger: { trigger: el, start } },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, y, start]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
