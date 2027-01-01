import Link from 'next/link'
import { ArrowLeft, ArrowRight, Heart, Sparkles, Instagram, Mail } from 'lucide-react'
import { InteractiveBackground } from '@/components/InteractiveBackground'

interface Person {
  name: string
  role: string
  quote: string
  image: string
  imageClass?: string
  instagram?: string
  email?: string
}

const founders: Person[] = [
  {
    name: 'Діана Дмитрюк',
    role: 'Керівниця та співзасновниця Plekayou',
    quote:
      '«Плекати — означає з любов\'ю вирощувати. А «PLEKAYOU» — з любов\'ю вкладатися у справу, яка формує тебе самого.\n\nДля мене це про вплив на освіту й насамперед про спільноту: людей, які вірять в Україну та готові ділитися часом і ресурсами заради інших. Це так само і про свій внутрішній вогник, адже ми намагаємось створювати події, які допомагають залишатися стійкими у ці буремні часи.»',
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

const team: Person[] = [
  {
    name: 'Вікторія Носач',
    role: 'Програмна координаторка',
    quote:
      '«Як викладачка та науковиця, я переконана, що освіта має бути доступною, цікавою та надихати на розвиток. Волонтерство для мене — це можливість ділитися своїми знаннями й досвідом, допомагаючи іншим реалізовувати власний потенціал. Plekayou — це можливість робити внесок у розвиток української освіти навіть поза стінами університету. Адже я вірю, що інвестиції в освіту молоді — це інвестиції в майбутнє України».',
    image: '/images/viktoriia.jpg',
    imageClass: 'scale-125',
    instagram: 'https://www.instagram.com/victory_nosach',
    email: 'victorynosach@gmail.com',
  },
  {
    name: 'Марія Мошик',
    role: 'Координаторка подій та комунікацій',
    quote:
      '«Чим більше я вивчаю, тим більше я розумію наскільки величезний та невідомий світ.»',
    image: '/images/mariia-moshyk.jpg',
    instagram: 'https://www.instagram.com/superinckog/',
  },
  {
    name: 'Марія Лученко',
    role: 'Івент-менеджерка',
    quote:
      '«Волонтерство для мене — це можливість вийти за межі теорії та побачити, як ідеї перетворюються на реальні дії, як формується відповідальність і наскільки багато можна навчитися поза звичним середовищем.»',
    image: '/images/mariia-luchenko.jpg',
    instagram: 'https://www.instagram.com/luchmariiia/',
  },
  {
    name: 'Євгеній Карпенко',
    role: 'Дизайнер',
    quote:
      '«Plekayou — це можливість. Можливість стати краще, можливість розвиватися та знайти приятелів та можливість бути собою:)»',
    image: '/images/yevhenii.jpg',
    instagram: 'https://www.instagram.com/imponomasss/',
  },
]

function PersonRow({
  person,
  isLast,
}: {
  person: Person
  isLast: boolean
}) {
  return (
    <div
      className={`flex flex-col sm:flex-row items-start gap-6 py-8 ${
        !isLast ? 'border-b border-[#BDE5FF]' : ''
      }`}
    >
      <div className="w-32 h-32 shrink-0 rounded-full overflow-hidden bg-[#BDE5FF]/20 border-2 border-[#BDE5FF] shadow-[0_8px_20px_rgba(83,166,216,0.12)]">
        <img
          src={person.image}
          alt={person.name}
          className={`w-full h-full object-cover object-top ${person.imageClass || ''}`}
        />
      </div>

      <div className="flex-1">
        <h3 className="text-xl md:text-2xl font-bold text-[#353535] mb-1">
          {person.name}
        </h3>
        <p className="text-sm font-semibold text-[#53A6D8] mb-3">
          {person.role}
        </p>
        {person.quote && (
          <p className="text-sm md:text-base font-medium text-[#353535]/75 leading-relaxed whitespace-pre-line">
            {person.quote}
          </p>
        )}

        {(person.instagram || person.email) && (
          <div className="flex flex-wrap items-center gap-3 pt-3">
            {person.instagram && (
              <a
                href={person.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#53A6D8] hover:underline"
              >
                <Instagram className="w-3.5 h-3.5" />
                Instagram
              </a>
            )}
            {person.email && (
              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#53A6D8] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                {person.email}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] min-h-screen relative overflow-hidden">
      <InteractiveBackground />

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative pt-24 pb-12 px-6 max-w-6xl mx-auto z-10">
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
      <section className="max-w-6xl mx-auto px-6 py-10 relative z-10">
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
              <PersonRow
                key={person.name}
                person={person}
                isLast={index === founders.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── КОМАНДА ───────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-12 relative z-10 border-t border-[#BDE5FF]/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col items-start">
            <h2 className="text-3xl md:text-4xl font-bold text-[#353535] leading-tight mb-5">
              Наша <br /> команда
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
            {team.map((member, index) => (
              <PersonRow
                key={member.name}
                person={member}
                isLast={index === team.length - 1}
              />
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