import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { ArrowRight, Calendar, Users, BookOpen, ShieldCheck, Compass } from 'lucide-react'
import { InteractiveBackground } from '@/components/InteractiveBackground'
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel'
import { FaqSection } from '@/components/FaqSection'

export const revalidate = 0

const founders = [
  {
    name: 'Діана Дмитрюк',
    role: 'Керівниця, співзасновниця Plekayou',
    bio: '«Для мене Plekayou — це про рівний шанс для кожної дитини. Якісна освіта не має залежати від обставин чи фінансових можливостей родини. Водночас це простір, де ти завжди будеш "своїм": безпечне місце, де можна вчитися, ставити будь-які питання і зростати поруч із тими, хто в тебе вірить.»',
    image: '/images/diana.jpg',
  },
  {
    name: 'Анастасія Хлань',
    role: 'Співзасновниця Plekayou',
    bio: '«Я люблю Plekayou за людей. Команда, репетитори, учні — всі вони створюють теплу спільноту, яка мотивує працювати задля кращого майбутнього України, ділитися українським та плекати українське разом. Дякую кожному та кожній за підтримку нашої ініціативи!»',
    image: '/images/anastasiia.jpg',
  },
]

export default async function HomePage() {
  const supabase = await createClient()

  const [
    { count: volunteersCount },
    { count: pairsCount },
    eventsRes,
    partnersRes,
  ] = await Promise.all([
    supabase.from('volunteers').select('*', { count: 'exact', head: true }),
    supabase.from('pairs').select('*', { count: 'exact', head: true }),
    supabase.from('events').select('*').order('event_date', { ascending: true }).limit(3),
    supabase.from('partners').select('*'),
  ])

  const events = eventsRes.data || []
  const partners = partnersRes.data || []
  const pairs = pairsCount && pairsCount > 0 ? pairsCount : 300
  const hours = volunteersCount && volunteersCount > 0 ? volunteersCount * 50 : 900

  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] relative overflow-hidden">
      <InteractiveBackground />

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative pt-24 pb-16 px-6 max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#353535] leading-[1.05]">
              Плекай майбутнє <span className="text-[#53A6D8] underline decoration-[#BDE5FF] decoration-wavy decoration-4">своєї</span> країни
            </h1>

            <p className="text-lg md:text-xl text-[#353535]/75 font-medium leading-relaxed max-w-2xl">
              Plekayou — українська молодіжна освітня волонтерська ініціатива. Ми прагнемо довести, що знання доступні кожному, а навчання може бути цікавим і різноманітним.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link 
                href="/join/student" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-xs font-bold text-white bg-[#53A6D8] hover:bg-[#3f8dbe] transition-all shadow-[0_10px_25px_rgba(83,166,216,0.3)]"
              >
                Знайти наставника <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                href="/join/volunteer" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-xs font-bold text-[#353535] bg-white border border-[#353535]/15 hover:border-[#53A6D8] transition-all shadow-sm"
              >
                Стати волонтером
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#BDE5FF]/20 p-10 rounded-[3rem] border border-[#BDE5FF] space-y-8 shadow-[0_15px_35px_rgba(83,166,216,0.1)] relative">
            <div className="relative w-48 h-16">
              <Image 
                src="/logo.png" 
                alt="Plekayou Logo" 
                fill 
                className="object-contain object-left"
                priority
              />
            </div>

            <div className="space-y-4">
              <div className="border-t border-[#BDE5FF] pt-4 flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-wider text-[#353535]/60 font-semibold">Успішних пар</span>
                <span className="text-3xl font-bold text-[#53A6D8]">{pairs}+</span>
              </div>
              <div className="border-t border-[#BDE5FF] pt-4 flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-wider text-[#353535]/60 font-semibold">Волонтерських годин</span>
                <span className="text-3xl font-bold text-[#353535]">{hours}+</span>
              </div>
              <div className="border-t border-[#BDE5FF] pt-4 flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-wider text-[#353535]/60 font-semibold">Діяльність</span>
                <span className="text-3xl font-bold text-[#353535]">з 2023 року</span>
              </div>
              <Link
                href="/winter"
                className="group border-t border-[#BDE5FF] pt-4 flex justify-between items-baseline hover:border-[#53A6D8] transition-colors"
              >
                <span className="text-xs uppercase tracking-wider text-[#53A6D8] font-bold">Новий потік</span>
                <span className="text-sm font-bold text-[#353535] group-hover:text-[#53A6D8] inline-flex items-center gap-1 transition-colors">
                  Зима — весна 2027
                  <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ───────────────────────── ПОТІК ЗИМА — ВЕСНА 2027 ───────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10 border-t border-[#BDE5FF]/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8] mb-3">
              20 січня — 30 березня 2027
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#353535] leading-tight mb-6">
              Потік <br /> зима — весна <br /> 2027
            </h2>

            <svg
              width="84"
              height="16"
              viewBox="0 0 84 16"
              fill="none"
              className="mb-8 text-[#53A6D8]"
            >
              <path
                d="M2 10C10 2 18 14 26 6C34 -2 42 14 50 6C58 -2 66 14 74 6C78 2 80 6 82 8"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <Link
              href="/winter"
              className="group inline-flex items-center gap-2 text-base font-semibold text-[#353535] border-b-2 border-[#353535] pb-1 hover:text-[#53A6D8] hover:border-[#53A6D8] transition-colors"
            >
              Усі деталі потоку
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="py-7 border-b border-[#BDE5FF] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <span className="text-sm font-bold text-[#53A6D8] tabular-nums sm:w-36 shrink-0">12.01.2027</span>
              <div className="sm:flex-1">
                <h3 className="text-xl font-bold text-[#353535]">Старт набору викладачів</h3>
                <p className="text-sm font-medium text-[#353535]/70 mt-1">
                  Реєстрація на платформі та предметне тестування з 12 шкільних напрямків.
                </p>
              </div>
            </div>

            <div className="py-7 border-b border-[#BDE5FF] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <span className="text-sm font-bold text-[#53A6D8] tabular-nums sm:w-36 shrink-0">15.01.2027</span>
              <div className="sm:flex-1">
                <h3 className="text-xl font-bold text-[#353535]">Старт набору учнів</h3>
                <p className="text-sm font-medium text-[#353535]/70 mt-1">
                  Подання анкет і поступове формування пар «учень — викладач».
                </p>
              </div>
            </div>

            <div className="py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <span className="text-sm font-bold text-[#53A6D8] tabular-nums sm:w-36 shrink-0">20.01.2027</span>
              <div className="sm:flex-1">
                <h3 className="text-xl font-bold text-[#353535]">Офіційний старт потоку</h3>
                <p className="text-sm font-medium text-[#353535]/70 mt-1">
                  Початок регулярних безкоштовних занять до 30 березня 2027 року.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ───────────────────────── НАПРЯМКИ ───────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-12 relative z-10 border-t border-[#BDE5FF]/40">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">Напрямки</span>
            <h2 className="text-3xl md:text-4xl font-bold">Що ми робимо?</h2>
          </div>
          <p className="text-xs font-medium text-[#353535]/60 max-w-sm">
            Створюємо середовище, де кожен крок спрямований на твій впевнений особистий та освітній ріст.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { num: '01', title: 'Репетиторство', desc: 'Розбудовуємо спільноту репетиторів-волонтерів.' },
            { num: '02', title: 'Модерація', desc: 'Модеруємо взаємодію між учнями та репетиторами.' },
            { num: '03', title: 'Ініціативи', desc: 'Залучаємо молодь до викладацької та волонтерської діяльності.' },
            { num: '04', title: 'Події', desc: 'Організовуємо різноманітні освітні заходи.' },
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 flex flex-col justify-between space-y-8 shadow-[0_8px_25px_rgba(83,166,216,0.06)] hover:border-[#53A6D8] transition-all">
              <span className="text-sm font-bold text-[#53A6D8] bg-[#BDE5FF]/30 w-10 h-10 rounded-2xl flex items-center justify-center">
                {item.num}
              </span>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-xs font-medium text-[#353535]/70 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────── ЗАСНОВНИЦІ ───────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10 border-t border-[#BDE5FF]/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-5 flex flex-col items-start">
            <h2 className="text-4xl md:text-5xl font-bold text-[#353535] leading-tight mb-6">
              Засновниці <br /> ініціативи
            </h2>

            <svg
              width="84"
              height="16"
              viewBox="0 0 84 16"
              fill="none"
              className="mb-8 text-[#53A6D8]"
            >
              <path
                d="M2 10C10 2 18 14 26 6C34 -2 42 14 50 6C58 -2 66 14 74 6C78 2 80 6 82 8"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-base font-semibold text-[#353535] border-b-2 border-[#353535] pb-1 hover:text-[#53A6D8] hover:border-[#53A6D8] transition-colors"
            >
              Переглянути команду
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            {founders.map((person, index) => (
              <div
                key={person.name}
                className={`flex flex-col sm:flex-row items-start gap-6 py-8 ${
                  index !== founders.length - 1
                    ? 'border-b border-[#BDE5FF]'
                    : ''
                }`}
              >
                <div className="w-24 h-24 shrink-0 rounded-full overflow-hidden bg-[#BDE5FF]/20 border-2 border-[#BDE5FF] shadow-[0_8px_20px_rgba(83,166,216,0.15)]">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#353535] mb-1">
                    {person.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#53A6D8] mb-2.5">
                    {person.role}
                  </p>
                  <p className="text-sm md:text-base font-medium text-[#353535]/70 leading-relaxed">
                    {person.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ───────────────────────── ВІДГУКИ (карусель) ───────────────────────── */}
      <TestimonialsCarousel pairs={pairs} />

      {/* ───────────────────────── ЦІННОСТІ ───────────────────────── */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">Наші цінності</span>
            <h2 className="text-3xl md:text-4xl font-bold">На чому тримається Plekayou</h2>
            <p className="text-xs font-medium text-[#353535]/70 leading-relaxed">
              Чотири принципи, які визначають, як ми вчимо, підтримуємо й будуємо спільноту.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: 'Доступність', text: 'Якісні знання не мають коштувати грошей або залежати від обставин чи місця, де живе дитина.' },
              { icon: Users, title: 'Рівність', text: 'У нас немає «зверху вниз»: усі на рівних, без страху помилятися чи ставити будь-які питання.' },
              { icon: ShieldCheck, title: 'Свобода', text: 'Пари самі обирають свій темп, формат і графік. Ми допомагаємо, а не контролюємо.' },
              { icon: Compass, title: 'Україноцентричність', text: 'Навчаємо українською, плекаємо своє й разом працюємо заради майбутнього України.' },
            ].map((val, i) => (
              <div key={i} className="p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 space-y-4 shadow-[0_8px_25px_rgba(83,166,216,0.06)]">
                <div className="w-10 h-10 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base">{val.title}</h3>
                <p className="text-xs font-medium text-[#353535]/70 leading-relaxed">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── FAQ (Поширені питання) ───────────────────────── */}
      <FaqSection />

      {/* ───────────────────────── ШВИДКА НАВІГАЦІЯ ───────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="p-8 md:p-12 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_8px_25px_rgba(83,166,216,0.06)]">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">Навігація</span>
            <h3 className="text-2xl md:text-3xl font-bold">Досліджуй наші розділи</h3>
            <p className="text-xs font-medium text-[#353535]/70 max-w-md">
              Знайди все необхідне для навчання та розвитку в один клік.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link 
              href="/events" 
              className="px-6 py-3 rounded-2xl text-xs font-bold text-[#353535] bg-[#BDE5FF]/20 border border-[#BDE5FF] hover:bg-[#BDE5FF]/50 transition-all"
            >
              📅 Події
            </Link>
            <Link 
              href="/opportunities" 
              className="px-6 py-3 rounded-2xl text-xs font-bold text-[#353535] bg-[#BDE5FF]/20 border border-[#BDE5FF] hover:bg-[#BDE5FF]/50 transition-all"
            >
              ✨ Можливості
            </Link>
            <Link 
              href="/articles" 
              className="px-6 py-3 rounded-2xl text-xs font-bold text-[#353535] bg-[#BDE5FF]/20 border border-[#BDE5FF] hover:bg-[#BDE5FF]/50 transition-all"
            >
              📚 Блог
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────────────────── ПОДІЇ ───────────────────────── */}
      {events.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 space-y-10 py-16 relative z-10">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">Календар</span>
              <h2 className="text-3xl md:text-4xl font-bold">Найближчі події</h2>
            </div>
            <Link href="/events" className="text-xs font-bold text-[#53A6D8] hover:text-[#3f8dbe] flex items-center gap-1 shrink-0">
              Усі події <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event) => (
              <div key={event.id} className="p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 flex flex-col justify-between gap-8 shadow-[0_8px_25px_rgba(83,166,216,0.06)] hover:border-[#53A6D8] transition-all">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#53A6D8] bg-[#BDE5FF]/30 px-3.5 py-1.5 rounded-full">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(event.event_date).toLocaleDateString('uk-UA')}
                  </span>
                  <h3 className="text-xl font-bold">{event.title}</h3>
                  <p className="text-xs line-clamp-3 font-medium text-[#353535]/75 leading-relaxed">{event.description}</p>
                </div>
                {event.registration_url && (
                  <Link
                    href={event.registration_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full py-3.5 rounded-2xl text-xs font-bold text-white bg-[#53A6D8] hover:bg-[#3f8dbe] transition-colors shadow-[0_4px_15px_rgba(83,166,216,0.25)]"
                  >
                    Зареєструватись
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ───────────────────────── ПАРТНЕРИ ───────────────────────── */}
      {partners.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16 border-t border-[#BDE5FF]/40 relative z-10 text-center">
          <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#353535]/40 mb-10">
            З нами співпрацюють
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-12">
            {partners.map((partner) => (
              <div key={partner.id} className="text-base font-bold text-[#353535]/70 tracking-wide">
                {partner.name}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}