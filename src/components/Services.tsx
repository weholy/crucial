import { services } from '../data/studio';
import { Reveal } from './ui/Reveal';

export function Services() {
  return (
    <section id="services" className="relative bg-surface edge bay">
      <Reveal className="max-w-2xl">
        <span className="eyebrow">Что делаем</span>
        <h2 className="display mt-4 text-[clamp(1.8rem,4.4vw,3.4rem)]">Четыре направления, один подрядчик</h2>
      </Reveal>

      <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-[clamp(2.5rem,5vw,4rem)] md:grid-cols-2">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={(i % 2) * 0.06} className="border-t border-hair pt-6">
            <h3 className="display flex items-baseline gap-3 text-[clamp(1.3rem,2.6vw,2rem)]">
              <span className="text-[0.8rem] font-semibold text-volt">{String(i + 1).padStart(2, '0')}</span>
              {service.title}
            </h3>
            <ul className="mt-4 flex flex-col gap-2">
              {service.items.map((item) => (
                <li key={item} className="flex items-baseline gap-3 text-[0.95rem] text-ash">
                  <span className="mt-2 block h-1 w-1 shrink-0 rounded-full bg-volt" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
