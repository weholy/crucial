import { studio, sections } from '../data/studio';
import { getLenis } from '../lib/hooks';

export function Footer() {
  return (
    <footer className="relative bg-void edge py-[clamp(3rem,6vw,5rem)]">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <span className="display block text-[1.3rem]">
            Crucial<span className="text-volt">.</span>
          </span>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ash">
            {studio.address}
            <br />
            {studio.hours}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                const t = document.getElementById(s.id);
                if (t) getLenis()?.scrollTo(t, { offset: -70, duration: 1.3 });
              }}
              className="text-sm text-ash transition-colors hover:text-chalk"
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm lg:items-end">
          <a href={studio.telegram} target="_blank" rel="noreferrer" className="text-chalk transition-colors hover:text-volt">
            @{studio.tgHandle}
          </a>
          <a href={studio.whatsapp} target="_blank" rel="noreferrer" className="text-ash transition-colors hover:text-chalk">
            WhatsApp
          </a>
          <a href={studio.phoneHref} className="text-ash tabular-nums transition-colors hover:text-chalk">
            {studio.phone}
          </a>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-3 border-t border-hair pt-6 text-[0.78rem] text-slate sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Crucial Detailing</span>
        <a href={studio.yandexUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-chalk">
          Карточка на Яндекс Картах
        </a>
        <button
          type="button"
          onClick={() => getLenis()?.scrollTo(0, { duration: 1.3 })}
          className="self-start transition-colors hover:text-chalk sm:self-auto"
        >
          Наверх ↑
        </button>
      </div>
    </footer>
  );
}
