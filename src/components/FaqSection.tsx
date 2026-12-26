'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Чи справді навчання повністю безкоштовне?',
    a: 'Так, абсолютно. Усі заняття з репетиторами-волонтерами, події та матеріали в Plekayou безоплатні. Наша головна цінність — доступність освіти для кожної дитини без фінансових бар’єрів.',
  },
  {
    q: 'Хто може стати учнем або ученицею?',
    a: 'Учні та учениці, які хочуть підтягнути шкільні предмети й навчатися у комфортній, підтримуючій атмосфері. Потрібно лише заповнити анкету в розділі «Стати учнем».',
  },
  {
    q: 'Чи потрібен досвід викладання, щоб стати волонтером?',
    a: 'Не обов’язково. Головне — добре знати свій предмет, хотіти ділитися знаннями й бути готовим підтримувати дитину. Наша команда допоможе з адаптацією та першими кроками.',
  },
  {
    q: 'Як часто і в якому форматі проходять заняття?',
    a: 'Усі заняття проходять онлайн (Zoom, Google Meet тощо). Графік, тривалість і частоту уроків ви визначаєте разом у парі — так, як зручно обом.',
  },
  {
    q: 'Скільки триває навчання?',
    a: 'Навчання в парі триває рівно 3 місяці — це один повноцінний потік, щоб закрити прогалини та впевнено підтягнути предмет.',
  },
  {
    q: 'Чи видаєте ви сертифікат або підтвердження волонтерських годин?',
    a: 'Так! Волонтери, які активно проводять заняття та залучені до спільноти, можуть отримати сертифікат із підтвердженням волонтерського досвіду та годин.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="max-w-4xl mx-auto px-6 py-20 relative z-10">
      <div className="text-center space-y-3 mb-12">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">
          FAQ
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-[#353535]">
          Поширені <span className="text-[#53A6D8]">питання</span>
        </h2>
        <p className="text-xs md:text-sm font-medium text-[#353535]/70">
          Зібрали відповіді на те, про що найчастіше запитують учні, батьки та волонтери.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div
              key={idx}
              className={`rounded-[2rem] bg-white border transition-all overflow-hidden ${
                isOpen
                  ? 'border-[#53A6D8] shadow-[0_8px_25px_rgba(83,166,216,0.12)]'
                  : 'border-[#BDE5FF]/60 shadow-[0_4px_15px_rgba(83,166,216,0.05)] hover:border-[#53A6D8]/60'
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-7 py-5 flex items-center justify-between gap-4 text-left"
              >
                <span className="font-bold text-sm md:text-base text-[#353535]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#53A6D8] transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-7 pb-6 pt-1 text-xs md:text-sm font-medium text-[#353535]/75 leading-relaxed border-t border-[#BDE5FF]/30">
                  {item.a}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}