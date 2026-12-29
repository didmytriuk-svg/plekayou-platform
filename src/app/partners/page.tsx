import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { InteractiveBackground } from '@/components/InteractiveBackground'
import {
  Handshake,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Users,
  Heart,
  Target,
  Mail,
} from 'lucide-react'

export const revalidate = 0

export default async function PartnersPage() {
  const supabase = await createClient()
  const { data: partners } = await supabase.from('partners').select('*')

  const partnerList = partners || []

  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] min-h-screen relative overflow-hidden">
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
            <Handshake className="w-3.5 h-3.5" />
            Партнерство
          </span>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#353535] leading-[1.08]">
            З нами{' '}
            <span className="text-[#53A6D8] underline decoration-[#BDE5FF] decoration-wavy decoration-4">
              співпрацюють
            </span>
          </h1>

          <p className="text-base md:text-lg text-[#353535]/75 font-medium leading-relaxed">
            Plekayou відкритий до партнерства з освітніми ініціативами,
            громадськими та молодіжними організаціями, бізнесом і спільнотами,
            які поділяють нашу мету — робити якісну освіту доступною для кожної
            дитини в Україні.
          </p>
        </div>
      </section>

      {/* ───────────────────────── СПИСОК ПАРТНЕРІВ ───────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-10 relative z-10">
        {partnerList.length === 0 ? (
          <div className="p-12 rounded-[3rem] bg-white border border-[#BDE5FF]/60 text-center space-y-4 shadow-sm">
            <Sparkles className="w-10 h-10 text-[#53A6D8] mx-auto" />
            <h3 className="text-xl font-bold">Список партнерів оновлюється</h3>
            <p className="text-xs md:text-sm text-[#353535]/70 max-w-md mx-auto">
              Зовсім скоро тут з’являться організації та ініціативи, з якими ми
              створюємо спільні освітні проєкти.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnerList.map((partner) => (
              <div
                key={partner.id}
                className="p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 shadow-[0_8px_25px_rgba(83,166,216,0.06)] hover:border-[#53A6D8] transition-all flex flex-col items-center justify-center text-center gap-3 min-h-[160px]"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center">
                  <Handshake className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#353535]">
                  {partner.name}
                </h3>
                {partner.description && (
                  <p className="text-xs text-[#353535]/70 leading-relaxed">
                    {partner.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ───────────────────────── ЗАГАЛЬНА ІНФОРМАЦІЯ ТА ФОРМАТИ ───────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-16 relative z-10 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">
            Про співпрацю
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#353535]">
            Формати партнерства
          </h2>
          <p className="text-sm text-[#353535]/70 font-medium leading-relaxed">
            Ми цінуємо гнучкий підхід і завжди готові підібрати формат, який
            буде корисним і для вашої організації, і для нашої спільноти учнів
            та волонтерів.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Sparkles,
              title: 'Спільні події та вебінари',
              text: 'Організовуємо відкриті лекції, воркшопи, розмовні клуби та освітні проєкти для молоді.',
            },
            {
              icon: Users,
              title: 'Інформаційне партнерство',
              text: 'Обмінюємося можливостями, ділимося анонсами та підсилюємо ініціативи одне одного.',
            },
            {
              icon: Heart,
              title: 'Підтримка спільноти',
              text: 'Надаємо ресурси, менторство або корисні бонуси для наших репетиторів-волонтерів та учнів.',
            },
            {
              icon: Target,
              title: 'Соціальні проєкти',
              text: 'Спільно запускаємо довгострокові програми, спрямовані на подолання освітніх втрат.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 shadow-[0_8px_25px_rgba(83,166,216,0.06)] space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#353535]">{item.title}</h3>
              <p className="text-xs md:text-sm font-medium text-[#353535]/70 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────── СТАТИ ПАРТНЕРОМ ───────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-24 relative z-10">
        <div className="rounded-[3rem] bg-gradient-to-br from-[#BDE5FF]/35 via-white to-[#BDE5FF]/20 border border-[#BDE5FF] p-10 md:p-14 text-center space-y-6 shadow-[0_12px_30px_rgba(83,166,216,0.1)]">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#53A6D8] bg-white px-4 py-1.5 rounded-full border border-[#BDE5FF]">
            <Mail className="w-4 h-4" />
            Відкриті до ідей
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#353535]">
            Хочете стати партнером Plekayou?
          </h2>
          <p className="text-sm md:text-base font-medium text-[#353535]/70 max-w-xl mx-auto">
            Залиште нам повідомлення через форму зворотного зв’язку або
            дізнайтеся більше про нашу команду — ми з радістю обговоримо ідею
            співпраці.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/feedback"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-xs font-bold text-white bg-[#53A6D8] hover:bg-[#3f8dbe] transition-all shadow-[0_10px_25px_rgba(83,166,216,0.3)]"
            >
              Запропонувати співпрацю <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-xs font-bold text-[#353535] bg-white border border-[#BDE5FF] hover:border-[#53A6D8] transition-all"
            >
              Про нашу команду
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}