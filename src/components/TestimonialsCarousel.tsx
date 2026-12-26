'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Учениця Plekayou',
    role: 'Про заняття з Владиславою',
    text: '«Спочатку я хвилювалася: чи зможемо ми порозумітися, як перестати соромитися свого рівня... Але всі сумніви зникли вже після перших занять! З Владиславою не страшно помилятися — вона завжди підтримує, і завдяки цьому я бачу реальний результат. Вдячна Plekayou за можливість навчатися!»',
    tag: 'Спільнота',
  },
  {
    name: 'Мама учня',
    role: 'Відгук після занять',
    text: '«Попри молодий вік, у репетиторки дуже професійний підхід. Дитина на уроках працює із задоволенням та з радістю чекає на наступний урок. Щиро дякуємо!»',
    tag: 'Від батьків',
  },
  {
    name: 'Учень / Учениця',
    role: 'Українська мова',
    text: '«Дуже подобається! Рівень української в школі вже значно покращився. Пояснює зрозуміло і легко, у приємній атмосфері.»',
    tag: 'Результат',
  },
  {
    name: 'Мама учениці',
    role: 'Відгук про наставницю Юлю',
    text: '«Дуже хочеться подякувати викладачці: уважна, вихована, грамотна. Завдяки їй дитина значно покращила свій рівень знань. Юля дуже комунікабельна і всебічно розвинена. Величезна їй подяка!»',
    tag: 'Від батьків',
  },
  {
    name: 'Учень / Учениця',
    role: 'Англійська мова',
    text: '«Мені дуже сподобалось усе заняття розмовляти англійською! Викладачка розповідала дуже цікаво і зрозуміло, а матеріал легко засвоюється.»',
    tag: 'Англійська',
  },
  {
    name: 'Мама учня',
    role: 'Відгук про Олександру',
    text: '«Гарно, зрозуміло веде урок — кожне заняття не схоже одне на інше, цікаво, матеріал легко засвоюється. Одразу знайшли спільну мову. Спасибі Олександрі!»',
    tag: 'Від батьків',
  },
  {
    name: 'Учень / Учениця',
    role: 'Про заняття з Софією',
    text: '«Софія мені дуже сподобалась — викладає все зрозуміло, весело, гарно. Заняття дуже подобаються, моя репетиторка найкраща!»',
    tag: 'Атмосфера',
  },
  {
    name: 'Мама учня',
    role: 'Перше враження',
    text: '«Ми пройшли тільки перше заняття, знайомились. Перше враження дуже хороше від викладачки — вона максимально намагалася підлаштувати заняття під знання дитини.»',
    tag: 'Від батьків',
  },
  {
    name: 'Учень / Учениця',
    role: 'Про заняття з Ганною',
    text: '«Ганна дуже ввічлива, гарно пояснює. Дуже приємна репетиторка, одразу знайшли спільну мову, цікаво займатися!»',
    tag: 'Підтримка',
  },
  {
    name: 'Мама учениці',
    role: 'Відгук про викладання',
    text: '«Дуже вдячні: доступне викладання, легке спілкування з дитиною. Донька задоволена і з радістю приходить на кожен урок!»',
    tag: 'Від батьків',
  },
  {
    name: 'Учень / Учениця',
    role: 'Регулярні заняття',
    text: '«Викладачка дуже комунікативна, ненав’язливо та зрозуміло пояснює предмет. Я вже займаюся декілька місяців — уроки цікаві, тема стає зрозумілою одразу.»',
    tag: 'Прогрес',
  },
  {
    name: 'Учень / Учениця',
    role: 'Щирі емоції',
    text: '«Ще одне заняття пройшло чудово: учителька пояснює доступно, і спілкування відбувається у приємній атмосфері. Викладачка просто бомба, дуже добра й розуміюча!»',
    tag: 'Любов 💙',
  },
]

export function TestimonialsCarousel({ pairs }: { pairs: number }) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const scrollAmount = scrollRef.current.clientWidth * 0.85
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section className="bg-[#BDE5FF]/15 py-20 px-6 border-y border-[#BDE5FF]/30 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">
              Відгуки
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#353535] mt-1">
              Що кажуть <span className="text-[#53A6D8]">учні та батьки</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="hidden sm:inline-block text-xs font-semibold text-[#53A6D8] bg-white px-4 py-2.5 rounded-full border border-[#BDE5FF] shadow-sm mr-2">
              💙 {pairs}+ успішних пар
            </span>
            <button
              onClick={() => scroll('left')}
              aria-label="Попередні відгуки"
              className="w-11 h-11 rounded-full bg-white border border-[#BDE5FF] text-[#353535] hover:bg-[#53A6D8] hover:text-white hover:border-[#53A6D8] transition-all flex items-center justify-center shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              aria-label="Наступні відгуки"
              className="w-11 h-11 rounded-full bg-white border border-[#BDE5FF] text-[#353535] hover:bg-[#53A6D8] hover:text-white hover:border-[#53A6D8] transition-all flex items-center justify-center shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Карусель */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="w-[85vw] sm:w-[360px] lg:w-[390px] shrink-0 snap-start bg-white rounded-[2rem] p-7 shadow-[0_8px_25px_rgba(83,166,216,0.08)] border border-[#BDE5FF]/60 flex flex-col justify-between transition-transform hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl text-[#BDE5FF] font-bold leading-none">
                    “
                  </span>
                  <span className="text-xs font-semibold text-[#53A6D8] bg-[#BDE5FF]/25 px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <p className="text-[#353535] text-sm font-medium leading-relaxed mb-6">
                  {item.text}
                </p>
              </div>

              <div className="pt-4 border-t border-[#BDE5FF]/40">
                <p className="font-bold text-[#353535] text-base">
                  {item.name}
                </p>
                <p className="text-xs font-medium text-[#353535]/60">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}