'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { InteractiveBackground } from '@/components/InteractiveBackground'
import {
  Compass,
  Plus,
  Trash2,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'
import Link from 'next/link'

export default function AdminOpportunitiesPage() {
  const supabase = createClient()
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    title: '',
    category: 'Грант',
    description: '',
    link: '',
  })

  const loadOpportunities = async () => {
    const { data } = await supabase
      .from('opportunities')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setItems(data)
    setLoading(false)
  }

  useEffect(() => {
    loadOpportunities()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)
    setError(null)

    const { error: insertError } = await supabase.from('opportunities').insert([
      {
        title: form.title.trim(),
        category: form.category,
        description: form.description.trim(),
        link: form.link.trim() || null,
      },
    ])

    if (insertError) {
      setError('Помилка: ' + insertError.message)
    } else {
      setMessage('Можливість успішно опубліковано!')
      setForm({ title: '', category: 'Грант', description: '', link: '' })
      loadOpportunities()
    }
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Видалити цю можливість?')) return
    const { error: delError } = await supabase
      .from('opportunities')
      .delete()
      .eq('id', id)
    if (!delError) {
      setItems((prev) => prev.filter((item) => item.id !== id))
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
          Керування можливостями
        </h1>
        <p className="text-sm text-[#353535]/70">
          Гранти, обміни, хакатони, стипендії та навчальні програми для молоді.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF] shadow-[0_15px_40px_rgba(83,166,216,0.08)] space-y-5 h-fit"
        >
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#53A6D8]" /> Нова можливість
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
              Заголовок *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Наприклад: Стипендіальна програма 2026"
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Категорія
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
            >
              <option value="Грант">Грант</option>
              <option value="Програма обміну">Програма обміну</option>
              <option value="Стажування">Стажування</option>
              <option value="Хакатон">Хакатон</option>
              <option value="Стипендія">Стипендія</option>
              <option value="Курс / Навчання">Курс / Навчання</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Опис *
            </label>
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Умови участі, дедлайн, для кого..."
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8] resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Посилання на деталі
            </label>
            <input
              type="url"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              placeholder="https://..."
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3.5 rounded-2xl bg-[#53A6D8] text-white text-xs font-bold hover:bg-[#3f8dbe] transition-all shadow-md"
          >
            {saving ? 'Збереження...' : 'Додати можливість'}
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#53A6D8]" />
            Опубліковані ({items.length})
          </h2>

          {loading ? (
            <p className="text-xs text-[#353535]/50 py-8">Завантаження...</p>
          ) : items.length === 0 ? (
            <div className="p-10 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 text-center text-xs text-[#353535]/60">
              Ще немає можливостей.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-3xl bg-white border border-[#BDE5FF]/70 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#BDE5FF]/30 text-[#53A6D8] text-[10px] font-bold">
                      <Compass className="w-3 h-3" /> {item.category}
                    </span>
                    <h3 className="font-bold text-base">{item.title}</h3>
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl text-[#353535]/40 hover:text-red-500 hover:bg-red-50 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-[#353535]/75 leading-relaxed">
                  {item.description}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#53A6D8] hover:underline"
                  >
                    Відкрити посилання <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}