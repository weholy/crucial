import { useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { useSmoothScroll } from './lib/hooks';
import { DEMO } from './config';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Manifest } from './components/Manifest';
import { Process } from './components/Process';
import { Works } from './components/Works';
import { Services } from './components/Services';
import { Prices } from './components/Prices';
import { Studio } from './components/Studio';
import { Reviews } from './components/Reviews';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';
import { Watermark } from './components/Watermark';

export default function App() {
  const [ready, setReady] = useState(false);
  useSmoothScroll();

  useEffect(() => {
    const start = () => {
      setReady(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const timer = window.setTimeout(start, 400);
    document.fonts?.ready
      .then(() => {
        window.clearTimeout(timer);
        start();
      })
      .catch(start);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(58rem 40rem at 82% -12%, rgba(63,107,245,0.12), transparent 60%), radial-gradient(46rem 40rem at -6% 108%, rgba(63,107,245,0.07), transparent 55%)',
        }}
        aria-hidden
      />
      <div className="grain-layer" aria-hidden />

      {DEMO && <Watermark />}

      <Nav ready={ready} />

      <main>
        <Hero ready={ready} />
        <Manifest />
        <Process />
        <Works />
        <Services />
        <Prices />
        <Studio />
        <Reviews />
        <Contacts />
      </main>

      <Footer />
    </>
  );
}
