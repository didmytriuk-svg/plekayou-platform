import Link from 'next/link'
import { Montserrat } from 'next/font/google'
import { ArrowLeft, ArrowRight, Heart, Sparkles } from 'lucide-react'
import { InteractiveBackground } from '@/components/InteractiveBackground'

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
})

const founders = [
  {
    name: 'Діана Дмитрюк',
    role: 'Керівниця, співзасновниця Plekayou',
    quote:
      '«Для мене Plekayou — це про рівний шанс для кожної дитини. Якісна освіта не має залежати від обставин чи фінансових можливостей родини. Водночас це простір, де ти завжди будеш "своїм": безпечне місце, де можна вчитися, ставити будь-які питання і зростати поруч із тими, хто в тебе вірить.»',
    image: '/images/diana.jpg',
  },
  {
    name: 'Анастасія Хлань',
    role: 'Співзасновниця Plekayou',
    quote:
      '«Я люблю Plekayou за людей. Команда, репетитори, учні — всі вони створюють теплу спільноту, яка мотивує працювати задля кращого майбутнього України, ділитися українським та плекати українське разом. Дякую кожному та кожній за підтримку нашої ініціативи!»',
    image: '/images/anastasiia.jpg',
  },
]

const team = [
  {
    name: 'Богдан Савін',
    role: 'Координатор менеджерського відділу',
    quote:
      '«Plekayou — це вмотивовані люди, які прагнуть допомогти Україні. Вони надихають мене та наповнюють бажанням рухатися вперед попри всі перешкоди. Спільнота Plekayou — це нові друзі, нові ідеї, нові знання та досвід, що дуже для мене важливо!»',
    image: '/images/bohdan.jpg',
  },
  {
    name: 'Женя Дубина',
    role: 'Дизайнерка',
    quote:
      '«Plekayou надихає тим, що тут збираються активні та прогресивні люди. Вони втілюють в життя проєкти, мета яких — розвивати українську молодь.»',
    image: '/images/zhenia.jpg',
  },
]

export default function AboutPage() {
  return (
    <div
      className={`${montserrat.variable} font-[family-name:var(--font-montserrat)] text-[#353535] bg-[#FFFFFF] min-h-screen relative overflow-hidden`}
    >
      <InteractiveBackground />

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative pt-24 pb-14 px-6 max-w-6xl mx-auto z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#53A6D8] hover:text-[#3f8dbe] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          На головну
        </Link>

        <div className="max-w-3xl space-y-5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8] bg-[#BDE5FF]/30 px-4 py-1.5 rounded-full">
            <Heart className="w-3.5 h-3.5" />
            Люди Plekayou
          </span>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#353535] leading-[1.08]">
            Команда, яка{' '}
            <span className="text-[#53A6D8] underline decoration-[#BDE5FF] decoration-wavy decoration-4">
              плекає
            </span>{' '}
            майбутнє
          </h1>

          <p className="text-base md:text-lg text-[#353535]/75 font-medium leading-relaxed">
            Ми об’єднуємося навколо спільної мети — робити якісну освіту
            доступною для кожної дитини в Україні та створювати теплий,
            підтримуючий простір для навчання й волонтерства.
          </p>
        </div>
      </section>

      {/* ───────────────────────── ЗАСНОВНИЦІ ───────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col items-start">
            <h2 className="text-3xl md:text-4xl font-bold text-[#353535] leading-tight mb-5">
              Засновниці <br /> ініціативи
            </h2>
            <svg
              width="84"
              height="16"
              viewBox="0 0 84 16"
              fill="none"
              className="text-[#53A6D8]"
            >
              <path
                d="M2 10C10 2 18 14 26 6C34 -2 42 14 50 6C58 -2 66 14 74 6C78 2 80 6 82 8"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="lg:col-span-8 flex flex-col">
            {founders.map((person, index) => (
              <div
                key={person.name}
                className={`flex flex-col sm:flex-row items-start gap-6 py-8 ${
                  index !== founders.length - 1
                    ? 'border-b border-[#BDE5FF]'
                    : ''
                }`}
              >
                <div className="w-28 h-28 shrink-0 rounded-full overflow-hidden bg-[#BDE5FF]/20 border-2 border-[#BDE5FF] shadow-[0_8px_20px_rgba(83,166,216,0.15)]">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#353535] mb-1">
                    {person.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#53A6D8] mb-3">
                    {person.role}
                  </p>
                  <p className="text-sm md:text-base font-medium text-[#353535]/75 leading-relaxed">
                    {person.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── КОМАНДА ───────────────────────── */}
      <section className="bg-[#BDE5FF]/15 py-20 px-6 border-y border-[#BDE5FF]/30 relative z-10 mt-10">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">
              Наша команда
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#353535]">
              Ті, хто рухає <span className="text-[#53A6D8]">Plekayou</span> щодня
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-[2.5rem] p-8 border border-[#BDE5FF]/60 shadow-[0_8px_25px_rgba(83,166,216,0.08)] flex flex-col gap-6 hover:border-[#53A6D8] transition-all"
              >
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 shrink-0 rounded-full overflow-hidden bg-[#BDE5FF]/20 border-2 border-[#BDE5FF] shadow-sm">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#353535]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#53A6D8] mt-1">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="text-sm font-medium text-[#353535]/75 leading-relaxed">
                  {member.quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── СТАТИ ЧАСТИНОЮ КОМАНДИ ───────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="rounded-[3rem] bg-gradient-to-br from-[#BDE5FF]/35 via-white to-[#BDE5FF]/20 border border-[#BDE5FF] p-10 md:p-14 text-center space-y-6 shadow-[0_12px_30px_rgba(83,166,216,0.1)]">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#53A6D8] bg-white px-4 py-1.5 rounded-full border border-[#BDE5FF]">
            <Sparkles className="w-4 h-4" />
            Приєднуйся
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#353535]">
            Хочеш стати частиною нашої спільноти?
          </h2>
          <p className="text-sm md:text-base font-medium text-[#353535]/70 max-w-xl mx-auto">
            Ми завжди раді новим репетиторам-волонтерам, учням та ініціативним
            людям, які хочуть змінювати освіту в Україні разом.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/join/volunteer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-xs font-bold text-white bg-[#53A6D8] hover:bg-[#3f8dbe] transition-all shadow-[0_10px_25px_rgba(83,166,216,0.3)]"
            >
              Стати волонтером <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/join/student"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-xs font-bold text-[#353535] bg-white border border-[#BDE5FF] hover:border-[#53A6D8] transition-all"
            >
              Знайти наставника
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}