import Link from 'next/link'
import { InteractiveBackground } from '@/components/InteractiveBackground'

export const metadata = {
  title: 'Потік зима — весна 2027 | PLEKAYOU',
  description:
    'Безкоштовна освітня підтримка для учнів та волонтерська спільнота для викладачів PLEKAYOU. Старт потоку — 20 січня 2027 року.',
}

const timeline = [
  {
    date: '10.01',
    year: '2027',
    title: 'Готовність платформи',
    desc: 'Фіналізуємо тести, гайдлайни та перевіряємо реєстрацію.',
  },
  {
    date: '12.01',
    year: '2027',
    title: 'Набір викладачів',
    desc: 'Реєстрація на платформі та предметне тестування.',
  },
  {
    date: '15.01',
    year: '2027',
    title: 'Набір учнів',
    desc: 'Подання анкет і поступове формування пар.',
  },
  {
    date: '20.01',
    year: '2027',
    title: 'Старт потоку',
    desc: 'Перші регулярні заняття у сформованих тандемах.',
    highlight: true,
  },
  {
    date: '30.03',
    year: '2027',
    title: 'Фінал сезону',
    desc: 'Підбиваємо підсумки зими та весни 2027.',
  },
]

const subjects = [
  'Алгебра',
  'Геометрія',
  'Фізика',
  'Хімія',
  'Біологія',
  'Українська мова',
  'Українська література',
  'Зарубіжна література',
  'Історія України',
  'Всесвітня історія',
  'Англійська мова',
  'Німецька мова',
]

const criteria = [
  'Повна реєстрація та заповнена заявка на платформі',
  'Складений тест із вибраного предмета',
  'Достатньо часу та мотивації для регулярного репетиторства',
  'Спільні цінності зі спільнотою PLEKAYOU',
  'Вільне володіння українською мовою',
]

const interviewCases = [
  'Результат тесту на межі прохідного балу',
  'Неповні або суперечливі дані в анкеті',
  'Потрібно уточнити мотивацію, час або цінності',
]

export default function WinterStreamPage() {
  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] relative overflow-hidden min-h-screen">
      <InteractiveBackground />

      {/* ───────────────────────── 1. HERO (АКЦЕНТНА ТИПОГРАФІКА) ───────────────────────── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#BDE5FF] pb-6 text-[11px] font-bold uppercase tracking-[0.22em]">
            <span className="text-[#53A6D8]">Сезонний набір · PLEKAYOU</span>
            <span className="text-[#353535]/60">20 січня — 30 березня 2027</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-[6.5rem] font-bold tracking-tight leading-[0.95] text-[#353535]">
            Зима <span className="text-[#53A6D8] font-normal italic">—</span> весна{' '}
            <br className="hidden sm:block" />
            <span className="text-[#53A6D8] underline decoration-[#BDE5FF] decoration-wavy decoration-4 underline-offset-8">
              2027
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pt-4">
            <p className="lg:col-span-6 text-lg md:text-xl font-medium text-[#353535]/75 leading-relaxed">
              Безкоштовна освітня підтримка для школярів та простір для молоді, яка хоче ділитися знаннями. Навчання у своєму темпі — без тиску, зайвої формальності та барʼєрів.
            </p>

            <div className="lg:col-span-6 flex flex-wrap lg:justify-end gap-4">
              <Link
                href="/join/student"
                className="px-8 py-4 rounded-full bg-[#353535] text-white text-xs font-bold tracking-wide hover:bg-[#53A6D8] transition-colors"
              >
                Стати учнем (з 15.01) ↗
              </Link>
              <Link
                href="/join/volunteer"
                className="px-8 py-4 rounded-full border border-[#353535] text-[#353535] text-xs font-bold tracking-wide hover:border-[#53A6D8] hover:text-[#53A6D8] transition-colors"
              >
                Стати викладачем (з 12.01)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── 2. ГОРИЗОНТАЛЬНИЙ ТАЙМІНГ ───────────────────────── */}
      <section className="relative z-10 border-y border-[#BDE5FF] bg-[#F8FBFF]/70 py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Ритм потоку
            </h2>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#53A6D8]">
              5 ключових дат
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {timeline.map((item) => (
              <div
                key={item.date}
                className={`relative pt-6 border-t-2 ${
                  item.highlight ? 'border-[#53A6D8]' : 'border-[#BDE5FF]'
                } space-y-3`}
              >
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-4xl font-bold tabular-nums tracking-tight ${
                      item.highlight ? 'text-[#53A6D8]' : 'text-[#353535]'
                    }`}
                  >
                    {item.date}
                  </span>
                  <span className="text-xs font-semibold text-[#353535]/40">
                    {item.year}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#353535]">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-[#353535]/65 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── 3. ПРЕДМЕТИ (ВИРАЗНИЙ ТИПОГРАФІЧНИЙ БЛОК) ───────────────────────── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#53A6D8]">
              Напрямки навчання
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              12 предметів, у яких <br className="hidden sm:block" />
              ми поруч
            </h2>
          </div>
          <p className="text-sm font-medium text-[#353535]/65 max-w-xs leading-relaxed">
            Обирай один або кілька напрямків для навчання чи викладання у новому сезоні.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-5 pt-4">
          {subjects.map((subject, idx) => (
            <span
              key={subject}
              className="group inline-flex items-baseline gap-2.5 text-2xl sm:text-3xl md:text-4xl font-bold text-[#353535] hover:text-[#53A6D8] transition-colors cursor-default"
            >
              <sup className="text-[11px] font-bold text-[#53A6D8] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </sup>
              <span>{subject}</span>
              {idx !== subjects.length - 1 && (
                <span className="text-[#BDE5FF] font-normal ml-3 select-none">/</span>
              )}
            </span>
          ))}
        </div>
      </section>

      {/* ───────────────────────── 4. ВІДБІР ВИКЛАДАЧІВ (КОНТРАСТНИЙ РОЗВОРОТ) ───────────────────────── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[2.5rem] overflow-hidden border border-[#BDE5FF]">
          {/* Ліва контрастна колонка */}
          <div className="lg:col-span-6 bg-[#53A6D8] text-white p-10 md:p-14 flex flex-col justify-between gap-10">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/80">
                Для майбутніх викладачів
              </span>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                Кого ми шукаємо в команду
              </h2>
            </div>

            <ul className="space-y-4">
              {criteria.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-4 text-sm md:text-base font-medium text-white/95 border-b border-white/20 pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="text-xs font-bold text-white/70 tabular-nums mt-1">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Права світла колонка */}
          <div className="lg:col-span-6 bg-[#FFFFFF] p-10 md:p-14 flex flex-col justify-between gap-10">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#53A6D8]">
                Без зайвих дзвінків
              </span>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#353535]">
                Коли проводимо співбесіду
              </h2>
              <p className="text-sm md:text-base font-medium text-[#353535]/70 leading-relaxed">
                Співбесіда не є обовʼязковою для всіх — вона призначається лише тоді, коли потрібно краще познайомитися з кандидатом(-кою):
              </p>
            </div>

            <ul className="space-y-4">
              {interviewCases.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm md:text-base font-medium text-[#353535]/80 border-b border-[#BDE5FF] pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="text-[#53A6D8] font-bold">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────────────────── 5. ФІНАЛЬНИЙ ПЕРЕХІД ───────────────────────── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-28 pt-8 flex flex-col md:flex-row md:items-end justify-between gap-10 border-t border-[#BDE5FF]">
        <div className="space-y-3">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Зустрінемося взимку.
          </h2>
          <p className="text-sm md:text-base font-medium text-[#353535]/65">
            Реєстрація викладачів — з 12 січня, учнів — з 15 січня 2027 року.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="text-sm font-semibold text-[#353535]/60 hover:text-[#53A6D8] transition-colors"
          >
            ← На головну
          </Link>
          <Link
            href="/join/student"
            className="text-base font-bold text-[#353535] border-b-2 border-[#353535] pb-1 hover:text-[#53A6D8] hover:border-[#53A6D8] transition-colors"
          >
            Подати заявку ↗
          </Link>
        </div>
      </section>
    </div>
  )
}