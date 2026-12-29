'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { InteractiveBackground } from '@/components/InteractiveBackground'
import {
  BookOpen,
  Plus,
  Trash2,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'
import Link from 'next/link'

export default function AdminArticlesPage() {
  const supabase = createClient()
  const [articles, setArticles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    title: '',
    author: 'Команда Плекаю',
    excerpt: '',
    content: '',
  })

  const loadArticles = async () => {
    const { data } = await supabase
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setArticles(data)
    setLoading(false)
  }

  useEffect(() => {
    loadArticles()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)
    setError(null)

    const { error: insertError } = await supabase.from('articles').insert([
      {
        title: form.title.trim(),
        author: form.author.trim() || 'Команда Плекаю',
        excerpt: form.excerpt.trim(),
        content: form.content.trim(),
      },
    ])

    if (insertError) {
      setError('Помилка: ' + insertError.message)
    } else {
      setMessage('Статтю успішно опубліковано в блозі!')
      setForm({
        title: '',
        author: 'Команда Плекаю',
        excerpt: '',
        content: '',
      })
      loadArticles()
    }
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Видалити цю статтю?')) return
    const { error: delError } = await supabase.from('articles').delete().eq('id', id)
    if (!delError) {
      setArticles((prev) => prev.filter((a) => a.id !== id))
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
          Керування блогом
        </h1>
        <p className="text-sm text-[#353535]/70">
          У тексті статті можна використовувати Markdown:{' '}
          <code className="bg-[#EAF4FB] px-1.5 py-0.5 rounded">## Заголовок</code>,{' '}
          <code className="bg-[#EAF4FB] px-1.5 py-0.5 rounded">**жирний**</code>, списки через{' '}
          <code className="bg-[#EAF4FB] px-1.5 py-0.5 rounded">- </code>.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF] shadow-[0_15px_40px_rgba(83,166,216,0.08)] space-y-5 h-fit"
        >
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#53A6D8]" /> Нова стаття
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
              Заголовок статті *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Наприклад: Як ефективно планувати навчання"
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Автор
            </label>
            <input
              type="text"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Короткий анонс (відображається в картці) *
            </label>
            <textarea
              required
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="1–2 речення про суть статті..."
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8] resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#353535]/70">
              Повний текст статті *
            </label>
            <textarea
              required
              rows={10}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="## Вступ&#10;Пиши текст тут..."
              className="w-full px-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3.5 rounded-2xl bg-[#53A6D8] text-white text-xs font-bold hover:bg-[#3f8dbe] transition-all shadow-md"
          >
            {saving ? 'Публікація...' : 'Опублікувати статтю'}
          </button>
        </form>

        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#53A6D8]" />
            Усі статті ({articles.length})
          </h2>

          {loading ? (
            <p className="text-xs text-[#353535]/50 py-8">Завантаження...</p>
          ) : articles.length === 0 ? (
            <div className="p-10 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 text-center text-xs text-[#353535]/60">
              Статей ще немає.
            </div>
          ) : (
            articles.map((article) => (
              <div
                key={article.id}
                className="p-6 rounded-3xl bg-white border border-[#BDE5FF]/70 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-[#53A6D8] uppercase tracking-wider">
                      {article.author || 'Команда Плекаю'} •{' '}
                      {new Date(article.created_at).toLocaleDateString('uk-UA')}
                    </span>
                    <h3 className="font-bold text-base">{article.title}</h3>
                  </div>
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="p-2 rounded-xl text-[#353535]/40 hover:text-red-500 hover:bg-red-50 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-[#353535]/75 line-clamp-2">
                  {article.excerpt}
                </p>
                <Link
                  href={`/articles/${article.id}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#53A6D8] hover:underline"
                >
                  Переглянути на сайті <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}