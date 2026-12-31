import Link from 'next/link'
import {
  Snowflake,
  Calendar,
  BookOpen,
  Users,
  CheckCircle2,
  ArrowRight,
  Clock,
  ClipboardCheck,
  MessageSquare,
} from 'lucide-react'
import { InteractiveBackground } from '@/components/InteractiveBackground'

export const metadata = {
  title: 'Потік зима — весна 2027 | PLEKAYOU',
  description:
    'Офіційна сторінка потоку зима — весна 2027 від PLEKAYOU: ключові дати набору (12.01–30.03.2027), предмети, критерії відбору викладачів та реєстрація.',
}

const timeline = [
  {
    date: '10.01.2027',
    title: 'Готовність матеріалів та платформи',
    description: 'Завершення підготовки тестів, гайдлайнів і перевірка реєстрації.',
  },
  {
    date: '12.01.2027',
    title: 'Старт набору викладачів',
    description: 'Відкриття реєстрації на платформі та проходження предметного тесту.',
  },
  {
    date: '15.01.2027',
    title: 'Старт набору учнів',
    description: 'Реєстрація школярів та поступове формування пар «учень — викладач».',
  },
  {
    date: '20.01.2027',
    title: 'Офіційний старт потоку',
    description: 'Початок регулярних занять у сформованих тандемах.',
  },
  {
    date: '30.03.2027',
    title: 'Завершення потоку',
    description: 'Підбиття підсумків сезону зима — весна 2027.',
  },
]

const subjects = [
  'Алгебра',
  'Геометрія',
  'Історія України',
  'Всесвітня історія',
  'Українська мова',
  'Українська література',
  'Зарубіжна література',
  'Хімія',
  'Біологія',
  'Фізика',
  'Англійська мова',
  'Німецька мова',
]

const teacherCriteria = [
  'Пройти реєстрацію на платформі та повністю заповнити заявку.',
  'Скласти тест із вибраного предмета на платформі.',
  'Мати достатньо часу та мотивації для регулярного репетиторства.',
  'Розділяти цінності спільноти PLEKAYOU.',
  'Володіти українською мовою.',
]

export default function WinterStreamPage() {
  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] relative overflow-hidden min-h-screen">
      <InteractiveBackground />

      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 relative z-10 space-y-20">
        {/* Hero */}
        <section className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#BDE5FF]/35 text-[#53A6D8] text-xs font-bold uppercase tracking-wider">
            <Snowflake className="w-4 h-4" />
            <span>20 січня — 30 березня 2027</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Потік зима — весна <span className="text-[#53A6D8]">2027</span>
          </h1>

          <p className="text-sm md:text-base text-[#353535]/75 leading-relaxed whitespace-pre-line">
            Безкоштовна освітня підтримка для учнів та волонтерська спільнота для викладачів PLEKAYOU.
            Обирай напрямок, реєструйся на платформі та долучайся до нового сезону.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/student"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl text-xs font-bold text-white bg-[#53A6D8] hover:bg-[#3f8dbe] transition-all shadow-[0_10px_25px_rgba(83,166,216,0.3)] inline-flex items-center justify-center gap-2"
            >
              Стати учнем (з 15.01) <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/volunteer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl text-xs font-bold text-[#353535] bg-white border border-[#BDE5FF] hover:border-[#53A6D8] hover:text-[#53A6D8] transition-all inline-flex items-center justify-center gap-2"
            >
              Стати викладачем (з 12.01)
            </Link>
          </div>
        </section>

        {/* Коротко про ключові параметри */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 rounded-[2rem] bg-[#F8FBFF] border border-[#BDE5FF]/80 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#BDE5FF]/40 text-[#53A6D8] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/60">
                Тривалість потоку
              </p>
              <p className="text-sm font-bold mt-1">20.01.2027 — 30.03.2027</p>
            </div>
          </div>

          <div className="p-6 rounded-[2rem] bg-[#F8FBFF] border border-[#BDE5FF]/80 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#BDE5FF]/40 text-[#53A6D8] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/60">
                Напрямки
              </p>
              <p className="text-sm font-bold mt-1">12 шкільних предметів</p>
            </div>
          </div>

          <div className="p-6 rounded-[2rem] bg-[#F8FBFF] border border-[#BDE5FF]/80 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#BDE5FF]/40 text-[#53A6D8] flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/60">
                Відбір викладачів
              </p>
              <p className="text-sm font-bold mt-1">Анкета + тест на платформі</p>
            </div>
          </div>
        </section>

        {/* Ключові дати */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Ключові дати
            </h2>
            <p className="text-xs md:text-sm text-[#353535]/70">
              Таймінг підготовки, набору та проведення потоку зима — весна 2027.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {timeline.map((item) => (
              <div
                key={item.date}
                className="p-6 rounded-[2rem] bg-white border border-[#BDE5FF] shadow-[0_10px_25px_rgba(83,166,216,0.06)] flex flex-col justify-between space-y-3"
              >
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#BDE5FF]/35 text-[#53A6D8] text-xs font-bold">
                  {item.date}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-sm leading-snug">{item.title}</h3>
                  <p className="text-xs text-[#353535]/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Предмети потоку */}
        <section className="p-8 md:p-12 rounded-[3rem] bg-[#F8FBFF] border border-[#BDE5FF] space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Предмети потоку
            </h2>
            <p className="text-xs md:text-sm text-[#353535]/70">
              Напрямки, за якими можна навчатися або викладати у сезоні зима — весна 2027.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {subjects.map((subject) => (
              <span
                key={subject}
                className="px-5 py-2.5 rounded-full bg-white border border-[#BDE5FF] text-xs md:text-sm font-medium text-[#353535] shadow-sm"
              >
                {subject}
              </span>
            ))}
          </div>
        </section>

        {/* Як проходить відбір викладачів */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 md:p-10 rounded-[2.5rem] bg-white border border-[#BDE5FF] shadow-[0_12px_30px_rgba(83,166,216,0.08)] space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#BDE5FF]/35 text-[#53A6D8] flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl">Критерії відбору викладачів</h3>
            <ul className="space-y-3">
              {teacherCriteria.map((criterion) => (
                <li key={criterion} className="flex items-start gap-2.5 text-xs md:text-sm text-[#353535]/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#53A6D8] mt-2 shrink-0" />
                  <span>{criterion}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 md:p-10 rounded-[2.5rem] bg-white border border-[#BDE5FF] shadow-[0_12px_30px_rgba(83,166,216,0.08)] space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#BDE5FF]/35 text-[#53A6D8] flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl">Коли проводиться співбесіда</h3>
            <p className="text-xs md:text-sm text-[#353535]/75 leading-relaxed">
              Співбесіда не є обовʼязковою для всіх — вона призначається лише в окремих випадках, щоб краще познайомитися з кандидатом(-кою):
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-xs md:text-sm text-[#353535]/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#53A6D8] mt-2 shrink-0" />
                <span>Результат тесту на межі прохідного балу.</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs md:text-sm text-[#353535]/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#53A6D8] mt-2 shrink-0" />
                <span>Неповні або суперечливі дані в заявці.</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs md:text-sm text-[#353535]/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#53A6D8] mt-2 shrink-0" />
                <span>Є сумніви щодо мотивації, вільного часу або цінностей.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="p-10 md:p-14 rounded-[3rem] bg-white border border-[#BDE5FF] shadow-[0_20px_50px_rgba(83,166,216,0.1)] text-center space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Долучайся до потоку зима — весна 2027
          </h2>
          <p className="text-xs md:text-sm text-[#353535]/70 max-w-lg mx-auto leading-relaxed">
            Реєстрація викладачів (анкета + тест) відкривається 12 січня, а реєстрація учнів — 15 січня 2027 року.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/student"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl text-xs font-bold text-white bg-[#53A6D8] hover:bg-[#3f8dbe] transition-all inline-flex items-center justify-center gap-2"
            >
              Зареєструватися як учень <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/volunteer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl text-xs font-bold text-[#53A6D8] bg-[#F8FBFF] border border-[#BDE5FF] hover:border-[#53A6D8] transition-all inline-flex items-center justify-center gap-2"
            >
              Подати заявку викладача
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}