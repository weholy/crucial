import { useRef, useState } from 'react';
import { media, type MediaKey } from '../../data/media';
import { gsap } from '../../lib/gsap';
import { useIso } from '../../lib/hooks';

type Props = {
  name: MediaKey;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  parallax?: number;
  priority?: boolean;
};

export function Img({ name, sizes = '(max-width: 900px) 100vw, 50vw', className = '', imgClassName = '', parallax = 0, priority = false }: Props) {
  const asset = media[name];
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useIso(() => {
    if (!parallax || !wrap.current || !img.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img.current,
        { yPercent: -parallax },
        {
          yPercent: parallax,
          ease: 'none',
          scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }, wrap);
    return () => ctx.revert();
  }, [parallax]);

  if (!asset) return null;

  return (
    <div
      ref={wrap}
      className={`relative overflow-hidden bg-raised ${className}`}
      style={{ backgroundImage: `url(${asset.lqip})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <img
        ref={img}
        src={asset.src}
        srcSet={asset.srcSet}
        sizes={sizes}
        alt={asset.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-[900ms] ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        style={parallax ? { height: `${100 + parallax * 2.4}%`, marginTop: `${-parallax * 1.2}%` } : undefined}
      />
    </div>
  );
}
