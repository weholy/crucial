import { reviews, studio } from '../data/studio';
import { Reveal } from './ui/Reveal';

export function Reviews() {
  return (
    <section id="reviews" className="relative bg-void edge bay">
      <Reveal className="max-w-2xl">
        <span className="eyebrow">Отзывы</span>
        <h2 className="display mt-4 text-[clamp(1.8rem,4.4vw,3.4rem)]">
          Рейтинг {studio.rating.value} по {studio.rating.marks} оценкам
        </h2>
      </Reveal>

      <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, i) => (
          <Reveal
            key={review.author}
            delay={(i % 3) * 0.05}
            className={`flex flex-col justify-between gap-6 rounded-2xl border border-hair p-6 ${
              i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <p className="text-[0.95rem] leading-[1.7] text-ash">
              <span className="display mr-1 text-volt">«</span>
              {review.text}
              <span className="display ml-1 text-volt">»</span>
            </p>
            <footer className="flex items-baseline justify-between gap-3 border-t border-hair/60 pt-4">
              <span className="text-sm font-semibold text-chalk">{review.author}</span>
              <span className="text-[0.75rem] text-slate">
                {review.car ? `${review.car} · ` : ''}
                {review.date}
              </span>
            </footer>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
