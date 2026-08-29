export const studio = {
  name: 'Crucial Detailing',
  short: 'Crucial',
  tagline: 'Детейлинг-студия в Ясенево',
  address: 'Москва, Новоясеневский проспект, 7',
  addressShort: 'Новоясеневский просп., 7',
  metro: ['Ясенево', 'Новоясеневская', 'Битцевский парк'],
  phone: '+7 (910) 000-04-84',
  phoneHref: 'tel:+79100000484',
  tgHandle: 'crucialdtl',
  telegram: 'https://t.me/crucialdtl',
  whatsapp: 'https://wa.me/79100000484',
  hours: 'пн–пт · 10:00–20:00',
  hoursNote: 'выходные — по записи',
  coords: { lat: 55.607804, lon: 37.532933 },
  yandexOrgId: '133764074846',
  yandexUrl: 'https://yandex.ru/maps/org/crucial_detailing/133764074846/',
  rating: { value: '5,0', marks: 88, reviews: 34, award: 'Хорошее место 2026' },
} as const;

export const sections = [
  { id: 'process', label: 'Процесс' },
  { id: 'works', label: 'Работы' },
  { id: 'services', label: 'Услуги' },
  { id: 'prices', label: 'Прайс' },
  { id: 'studio', label: 'Студия' },
  { id: 'reviews', label: 'Отзывы' },
  { id: 'contacts', label: 'Контакты' },
] as const;

export type Step = { n: string; title: string; text: string; image: string };

export const process: Step[] = [
  {
    n: '01',
    title: 'Осмотр и дефектовка',
    text: 'Смотрим кузов при студийном свете, замеряем толщину лака, показываем, где сколы и риски. На осмотре решаем, что делать и в каком порядке.',
    image: 'depth-gauge',
  },
  {
    n: '02',
    title: 'Мойка и подготовка',
    text: 'Многоэтапная мойка, глина, обезжиривание. На этом же этапе разбираем салон и снимаем элементы там, где это нужно для работы.',
    image: 'wash-panel',
  },
  {
    n: '03',
    title: 'Работа',
    text: 'Полировка, керамика, оклейка плёнкой, химчистка — по составу заказа. Контроль на каждом шаге, фото в процессе.',
    image: 'polish-drama',
  },
  {
    n: '04',
    title: 'Финальный осмотр с вами',
    text: 'Принимаем работу вместе при свете. Поправляем спорные места на месте. Отдаём машину с гарантийным листом.',
    image: 'range-rover',
  },
];

export type Service = { title: string; items: string[] };

export const services: Service[] = [
  {
    title: 'Полировка и защита',
    items: ['Глубокая полировка кузова', 'Керамическое покрытие', 'Комплекс полировка + керамика', 'Антидождь на стекло', 'Бронирование фар'],
  },
  {
    title: 'Плёнка',
    items: ['Защитная полиуретановая плёнка', 'Оклейка зон риска', 'Замена цвета винилом и полиуретаном', 'Матовые и сатиновые обёртки', 'Оклейка лобового стекла'],
  },
  {
    title: 'Салон',
    items: ['Химчистка с разбором', 'Реставрация кожи', 'Перетяжка элементов', 'Шумоизоляция', 'Защитные составы на пластик и кожу'],
  },
  {
    title: 'Ещё',
    items: ['Тонировка и атермальная плёнка', 'Антихром', 'Покраска дисков и суппортов', 'Тюнинг головного света', 'Удаление вмятин без покраски'],
  },
];

export type PriceRow = { title: string; price: string };
export type PriceGroup = { id: string; label: string; rows: PriceRow[] };

export const packages: PriceRow[] = [
  { title: 'CRUCIAL START', price: '25 000' },
  { title: 'CRUCIAL PROTECT', price: '45 000' },
  { title: 'CRUCIAL RESTORE', price: '114 000' },
  { title: 'CRUCIAL ARMOR', price: '250 000' },
  { title: 'CRUCIAL BLACK', price: '255 000' },
];

export const priceGroups: PriceGroup[] = [
  {
    id: 'body',
    label: 'Кузов',
    rows: [
      { title: 'Полировка кузова', price: '20 000' },
      { title: 'Комплекс: полировка + керамика', price: '45 000' },
      { title: 'Оклейка защитной плёнкой', price: '220 000' },
      { title: 'Тюнинг головного света', price: '60 000' },
      { title: 'Удаление вмятин без покраски, PDR', price: '10 000' },
    ],
  },
  {
    id: 'exterior',
    label: 'Экстерьер',
    rows: [
      { title: 'Замена цвета винилом или полиуретаном', price: '250 000' },
      { title: 'Оклейка лобового стекла', price: '25 000' },
      { title: 'Покраска дисков', price: '25 000' },
      { title: 'Покраска суппортов', price: '25 000' },
    ],
  },
  {
    id: 'interior',
    label: 'Интерьер',
    rows: [
      { title: 'Химчистка салона', price: '25 000' },
      { title: 'Перетяжка салона', price: '20 000' },
      { title: 'Шумоизоляция', price: '12 000' },
      { title: 'Покрытие салона защитными составами', price: '8 000' },
      { title: 'Реставрация кожи салона', price: '4 000' },
      { title: 'Плёнка на глянцевые и матовые поверхности интерьера', price: '3 000' },
    ],
  },
  {
    id: 'service',
    label: 'Сервис',
    rows: [
      { title: 'Сертификат на услуги Crucial Detailing', price: '50 000' },
      { title: 'Разблокировка скрытых функций автомобиля', price: '8 000' },
    ],
  },
];

export type Work = { image: string; car: string; job: string };

export const works: Work[] = [
  { image: 'range-rover', car: 'Range Rover', job: 'Оклейка в сатин, антихром' },
  { image: 'porsche', car: 'Porsche 911', job: 'Полировка, керамика, салон' },
  { image: 'bmw-x7', car: 'BMW X7', job: 'Керамика кузова' },
  { image: 'merc-matte', car: 'Mercedes E-class', job: 'Матовая полиуретановая плёнка' },
  { image: 'suv-green', car: 'Exeed', job: 'Оклейка в тёмно-зелёный' },
  { image: 'rr-satin-rear', car: 'Range Rover', job: 'Защитная плёнка по кузову' },
  { image: 'suv-matte', car: 'Geely', job: 'Матовая обёртка' },
  { image: 'merc-silver', car: 'Mercedes E-class', job: 'Замена цвета плёнкой' },
];

export type Review = { author: string; date: string; car?: string; text: string };

export const reviews: Review[] = [
  {
    author: 'Влад П.',
    date: '06.2025',
    car: 'Porsche',
    text: 'Взял полный комплекс: полировка, оклейка плёнкой, керамика, химчистка салона и обработка кожи. Пригласили на финальный осмотр, поправили пару моментов — доволен как слон.',
  },
  {
    author: 'Дмитрий Д.',
    date: '05.2024',
    car: 'BMW X7',
    text: 'Делал керамику кузова и химчистку салона. По стоимости всё устроило, работа понравилась.',
  },
  {
    author: 'Александр Симаков',
    date: '01.2024',
    car: 'Volvo XC60',
    text: 'Полная химчистка салона. У меня светлый салон, за годы сильно загрязнился — вернули практически первоначальный вид.',
  },
  {
    author: 'Данил',
    date: '04.2022',
    car: 'BMW X5',
    text: 'Клеил зоны риска и красил диски. Приятная атмосфера в студии, ребята знающие своё дело, всё сделали быстро и качественно.',
  },
  {
    author: 'Алексей М.',
    date: '08.2026',
    text: 'Клеил машину полностью с заменой цвета, антихром и перешив руля. Результат просто поразительный. Технику можно доверять любую.',
  },
  {
    author: 'Светлана Вольская',
    date: '11.2020',
    car: 'Škoda',
    text: 'Нанесение керамики на новый автомобиль. Пошёл второй месяц — царапин и сколов нет, мыть авто стало легче.',
  },
  {
    author: 'Егор В.',
    date: '08.2026',
    text: 'Уже не сосчитать, сколько раз обращался. Всегда подскажут, помогут, сделают.',
  },
];

export const facts: [string, string][] = [
  ['Часы', 'пн–пт 10:00–20:00'],
  ['Выходные', 'по записи'],
  ['Оплата', 'карта · наличные'],
  ['На месте', 'своя мойка'],
  ['Запись', 'заранее, по телефону или в Telegram'],
  ['Гарантия', 'лист на выполненные работы'],
];
