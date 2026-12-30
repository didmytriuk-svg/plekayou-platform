'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { InteractiveBackground } from '@/components/InteractiveBackground'
import { Calendar, Clock, MapPin, Sparkles, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default function PublicEventsPage() {
  const supabase = createClient()
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchEvents() {
      const { data } = await supabase
        .from('events')
        .select('*')
        .order('event_date', { ascending: true })
      if (data) setEvents(data)
      setLoading(false)
    }
    fetchEvents()
  }, [supabase])

  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] relative overflow-hidden min-h-screen">
      <InteractiveBackground />

      <section className="relative pt-28 pb-12 px-6 max-w-6xl mx-auto z-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF4FB] text-[#53A6D8] text-xs font-bold uppercase tracking-wider">
          <Calendar className="w-4 h-4" />
          <span>Календар подій</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Події нашої спільноти
        </h1>
        <p className="text-base md:text-lg text-[#353535]/75 font-medium max-w-2xl leading-relaxed">
          Долучайся до відкритих лекцій, воркшопів, розмовних клубів та подій, які розширюють горизонти.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-28 relative z-10">
        {loading ? (
          <p className="text-sm text-[#353535]/50 text-center py-16">
            Завантаження подій...
          </p>
        ) : events.length === 0 ? (
          <div className="p-12 rounded-3xl bg-white border border-[#BDE5FF]/60 text-center space-y-4 shadow-sm">
            <Sparkles className="w-10 h-10 text-[#53A6D8] mx-auto" />
            <h3 className="text-xl font-bold">Наразі немає запланованих подій</h3>
            <p className="text-sm text-[#353535]/70 max-w-md mx-auto">
              Слідкуйте за оновленнями у нашій спільноті, зовсім скоро тут з’являться нові анонси.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="p-6 md:p-7 rounded-3xl bg-white border border-[#BDE5FF] shadow-[0_6px_24px_rgba(83,166,216,0.06)] flex flex-col justify-between gap-6 hover:border-[#53A6D8] hover:shadow-[0_12px_32px_rgba(83,166,216,0.12)] transition-all"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-[#EAF4FB] text-[#53A6D8] text-xs font-bold inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(ev.event_date).toLocaleDateString('uk-UA', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                    {ev.format && (
                      <span className="px-3 py-1 rounded-full bg-[#F8FBFF] border border-[#BDE5FF] text-[11px] font-bold text-[#353535]/70">
                        {ev.format}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-[#353535] leading-snug">
                    {ev.title}
                  </h3>

                  <p className="text-sm text-[#353535]/80 leading-relaxed whitespace-pre-line">
                    {ev.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#BDE5FF]/50 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#353535]/70 font-medium">
                    {ev.event_time && (
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#53A6D8]" />
                        <span>{ev.event_time}</span>
                      </div>
                    )}
                    {ev.location_or_link && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#53A6D8]" />
                        <span className="truncate max-w-[180px]">{ev.location_or_link}</span>
                      </div>
                    )}
                  </div>

                  <Link
                    href={
                      ev.registration_link && ev.registration_link.startsWith('http')
                        ? ev.registration_link
                        : '/join/student'
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#53A6D8] text-white text-xs font-bold hover:bg-[#3f8dbe] transition-all shadow-sm inline-flex items-center gap-2"
                  >
                    Зареєструватися <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}