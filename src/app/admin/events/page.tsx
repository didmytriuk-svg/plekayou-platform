'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { InteractiveBackground } from '@/components/InteractiveBackground'
import {
  Calendar,
  Plus,
  Trash2,
  ArrowLeft,
  Clock,
  MapPin,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'
import Link from 'next/link'

export default function AdminEventsPage() {
  const supabase = createClient()
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    event_date: '',
    event_time: '18:00',
    format: 'Онлайн',
    location_or_link: 'Zoom',
    registration_link: '',
  })

  const loadEvents = async () => {
    const { data } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: true })
    if (data) setEvents(data)
    setLoading(false)
  }

  useEffect(() => {
    loadEvents()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)
    setError(null)

    const { error: insertError } = await supabase.from('events').insert([
      {
        title: form.title.trim(),
        description: form.description.trim(),
        event_date: form.event_date,
        event_time: form.event_time.trim(),
        format: form.format,
        location_or_link: form.location_or_link.trim(),
        registration_link: form.registration_link.trim() || null,
      },
    ])

    if (insertError) {
      setError('Помилка при додаванні події: ' + insertError.message)
    } else {
      setMessage('Подію успішно додано на сайт!')
      setForm({
        title: '',
        description: '',
        event_date: '',
        event_time: '18:00',
        format: 'Онлайн',
        location_or_link: 'Zoom',
        registration_link: '',
      })
      loadEvents()
    }
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Видалити цю подію?')) return
    const { error: delError } = await supabase.from('events').delete().eq('id', id)
    if (!delError) {
      setEvents((prev) => prev.filter((ev) => ev.id !== id))
    }
  }

  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] relative overflow-hidden min-h-screen">
      <InteractiveBackground />

      <section className="relative pt-24 pb-8 px-6 max-w-6xl mx-auto z-10 space-y-4">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#53A6D8] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Назад до адмін-панелі
        </Link>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Керування подіями
        </h1>
        <p className="text-sm text-[#353535]/70">
          Усі додані події одразу з’являються у розділі «Події» на головній сторінці.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ФОРМА ДОДАВАННЯ */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 p-7 md:p-8 rounded-3xl bg-white border border-[#BDE5FF] shadow-[0_8px_30px_rgba(83,166,216,0.08)] space-y-5 h-fit"
        >
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#53A6D8]" /> Нова подія
          </h2>

          {error && (
            <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
              {error}
            </div>
          )}
          {message && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> {message}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Назва події *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Наприклад: Відкритий вебінар про CV"
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
                Дата *
              </label>
              <input
                type="date"
                required
                value={form.event_date}
                onChange={(e) => setForm({ ...form, event_date: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
                Час
              </label>
              <input
                type="text"
                value={form.event_time}
                onChange={(e) => setForm({ ...form, event_time: e.target.value })}
                placeholder="18:00"
                className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
                Формат
              </label>
              <select
                value={form.format}
                onChange={(e) => setForm({ ...form, format: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
              >
                <option value="Онлайн">Онлайн</option>
                <option value="Офлайн">Офлайн</option>
                <option value="Гібридний">Гібридний</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
                Локація / Платформа
              </label>
              <input
                type="text"
                value={form.location_or_link}
                onChange={(e) => setForm({ ...form, location_or_link: e.target.value })}
                placeholder="Zoom / Київ"
                className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Опис події *
            </label>
            <textarea
              required
              rows={6}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Коротко про те, що чекає учасників (переноси рядків зберігаються)..."
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium leading-relaxed focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Посилання на реєстрацію
            </label>
            <input
              type="url"
              value={form.registration_link}
              onChange={(e) => setForm({ ...form, registration_link: e.target.value })}
              placeholder="https://forms.gle/..."
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3.5 rounded-2xl bg-[#53A6D8] text-white text-xs font-bold hover:bg-[#3f8dbe] transition-all shadow-md"
          >
            {saving ? 'Збереження...' : 'Опублікувати подію'}
          </button>
        </form>

        {/* СПИСОК ПОДІЙ */}
        <div className="lg:col-span-7 space-y-5">
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#53A6D8]" />
            Активні події ({events.length})
          </h2>

          {loading ? (
            <p className="text-xs text-[#353535]/50 py-8">Завантаження...</p>
          ) : events.length === 0 ? (
            <div className="p-10 rounded-3xl bg-white border border-[#BDE5FF]/60 text-center text-xs text-[#353535]/60">
              Ще немає жодної події. Додай першу ліворуч!
            </div>
          ) : (
            events.map((ev) => (
              <div
                key={ev.id}
                className="p-6 md:p-7 rounded-3xl bg-white border border-[#BDE5FF] shadow-[0_6px_24px_rgba(83,166,216,0.06)] hover:border-[#53A6D8] transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF4FB] text-[#53A6D8] text-xs font-bold">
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
                    <h3 className="font-extrabold text-lg md:text-xl text-[#353535] leading-snug">
                      {ev.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => handleDelete(ev.id)}
                    className="p-2 rounded-xl text-[#353535]/40 hover:text-red-500 hover:bg-red-50 transition-all shrink-0"
                    title="Видалити подію"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[#353535]/80 leading-relaxed whitespace-pre-line">
                  {ev.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#BDE5FF]/50 text-xs font-medium text-[#353535]/70">
                  <div className="flex flex-wrap items-center gap-4">
                    {ev.event_time && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#53A6D8]" /> {ev.event_time}
                      </span>
                    )}
                    {ev.location_or_link && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#53A6D8]" /> {ev.location_or_link}
                      </span>
                    )}
                  </div>
                  {ev.registration_link && (
                    <a
                      href={ev.registration_link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EAF4FB] text-[#53A6D8] font-bold hover:bg-[#53A6D8] hover:text-white transition-all"
                    >
                      Форма <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}