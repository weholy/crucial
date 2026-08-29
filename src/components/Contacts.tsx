import { studio } from '../data/studio';
import { Reveal } from './ui/Reveal';
import { Cta } from './ui/Cta';

const mapSrc = `https://yandex.ru/map-widget/v1/?ll=${studio.coords.lon}%2C${studio.coords.lat}&z=16&mode=search&oid=${studio.yandexOrgId}&ol=biz`;

export function Contacts() {
  return (
    <section id="contacts" className="relative bg-surface edge bay">
      <Reveal>
        <span className="eyebrow">Контакты</span>
        <h2 className="display mt-4 max-w-3xl text-[clamp(1.9rem,5vw,3.8rem)]">
          Напишите в Telegram — посмотрим машину и посчитаем
        </h2>
      </Reveal>

      <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-x-[clamp(2rem,4vw,4rem)] gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="flex flex-col gap-5">
            <Cta href={studio.telegram} external className="w-fit">
              @{studio.tgHandle}
            </Cta>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={studio.whatsapp} target="_blank" rel="noreferrer" className="text-ash underline-offset-4 hover:text-chalk hover:underline">
                WhatsApp
              </a>
              <a href={studio.phoneHref} className="text-ash tabular-nums underline-offset-4 hover:text-chalk hover:underline">
                {studio.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <dl className="grid gap-5">
              {[
                ['Адрес', studio.address],
                ['Метро', studio.metro.join(' · ')],
                ['Часы', `${studio.hours} · ${studio.hoursNote}`],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-hair pt-3">
                  <dt className="text-[0.8rem] font-semibold text-slate">{k}</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-chalk">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="h-[46svh] w-full overflow-hidden rounded-2xl border border-hair lg:h-[54svh]">
            <iframe
              src={mapSrc}
              title="Crucial Detailing на карте"
              loading="lazy"
              className="h-full w-full opacity-90 grayscale transition-[filter,opacity] duration-700 hover:opacity-100 hover:grayscale-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
