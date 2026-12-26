'use client'

import { useState, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Search, X, Eye, CheckCircle2, Clock, UserX, Trash2, Mail, Phone, Send } from 'lucide-react'

type Volunteer = Record<string, any> & { id: string | number }

export function AdminVolunteersList({ initialVolunteers }: { initialVolunteers: Volunteer[] }) {
  const supabase = createClient()
  const [volunteers, setVolunteers] = useState<Volunteer[]>(initialVolunteers)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selected, setSelected] = useState<Volunteer | null>(null)
  const [loadingId, setLoadingId] = useState<string | number | null>(null)

  const filtered = useMemo(() => {
    return volunteers.filter((v) => {
      const status = (v.status || 'new').toLowerCase()
      if (statusFilter !== 'all' && status !== statusFilter) return false

      if (!search.trim()) return true
      const q = search.toLowerCase()
      return Object.values(v).some((val) =>
        val ? String(val).toLowerCase().includes(q) : false
      )
    })
  }, [volunteers, search, statusFilter])

  const updateStatus = async (id: string | number, newStatus: string) => {
    setLoadingId(id)
    const { error } = await supabase
      .from('volunteers')
      .update({ status: newStatus })
      .eq('id', id)

    if (!error) {
      setVolunteers((prev) =>
        prev.map((v) => (v.id === id ? { ...v, status: newStatus } : v))
      )
      if (selected?.id === id) {
        setSelected({ ...selected, status: newStatus })
      }
    } else {
      alert('Не вдалося оновити статус: ' + error.message)
    }
    setLoadingId(null)
  }

  const deleteVolunteer = async (id: string | number) => {
    if (!confirm('Точно видалити цю заявку викладача?')) return
    setLoadingId(id)
    const { error } = await supabase.from('volunteers').delete().eq('id', id)

    if (!error) {
      setVolunteers((prev) => prev.filter((v) => v.id !== id))
      if (selected?.id === id) setSelected(null)
    } else {
      alert('Не вдалося видалити: ' + error.message)
    }
    setLoadingId(null)
  }

  const getDisplayName = (v: Volunteer) =>
    v.full_name || v.name || `${v.first_name || ''} ${v.last_name || ''}`.trim() || 'Без імені'

  const getStatusBadge = (status?: string) => {
    switch ((status || 'new').toLowerCase()) {
      case 'approved':
      case 'active':
      case 'active_cabinet':
        return { label: 'Схвалено', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
      case 'rejected':
        return { label: 'Відхилено', cls: 'bg-rose-50 text-rose-700 border-rose-200' }
      default:
        return { label: status || 'Нова', cls: 'bg-[#BDE5FF]/35 text-[#53A6D8] border-[#BDE5FF]' }
    }
  }

  return (
    <div className="bg-white rounded-[2.5rem] p-6 md:p-8 border border-[#BDE5FF]/60 shadow-[0_8px_25px_rgba(83,166,216,0.06)] space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#353535]">
            Заявки викладачів ({filtered.length})
          </h2>
          <p className="text-xs font-medium text-[#353535]/60 mt-1">
            Натисни на будь-яку заявку, щоб відкрити всю анкету та керувати статусом
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#353535]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Пошук по імені, предмету..."
              className="pl-10 pr-4 py-2.5 rounded-2xl border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8] w-full sm:w-64"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-2xl border border-[#BDE5FF] text-xs font-semibold text-[#353535] bg-white focus:outline-none focus:border-[#53A6D8]"
          >
            <option value="all">Усі статуси</option>
            <option value="new">Нові</option>
            <option value="approved">Схвалені</option>
            <option value="active_cabinet">Активні (active_cabinet)</option>
            <option value="rejected">Відхилені</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-sm text-[#353535]/50 font-medium">
          Заявок за вашим фільтром не знайдено.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((v) => {
            const badge = getStatusBadge(v.status)
            return (
              <div
                key={v.id}
                onClick={() => setSelected(v)}
                className="cursor-pointer p-5 rounded-3xl border border-[#BDE5FF]/50 hover:border-[#53A6D8] hover:bg-[#BDE5FF]/5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-bold text-base text-[#353535]">
                      {getDisplayName(v)}
                    </span>
                    <span className={`text-[11px] font-bold px-3 py-0.5 rounded-full border ${badge.cls}`}>
                      {badge.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#353535]/65 font-medium">
                    {v.subject && <span>📚 {Array.isArray(v.subject) ? v.subject.join(', ') : v.subject}</span>}
                    {v.subjects && <span>📚 {Array.isArray(v.subjects) ? v.subjects.join(', ') : v.subjects}</span>}
                    {v.email && (
                      <span className="inline-flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-[#53A6D8]" /> {v.email}
                      </span>
                    )}
                    {v.telegram && (
                      <span className="inline-flex items-center gap-1">
                        <Send className="w-3.5 h-3.5 text-[#53A6D8]" /> {v.telegram}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected(v)
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-[#53A6D8] bg-[#BDE5FF]/25 hover:bg-[#BDE5FF]/50 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> Відкрити
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ───────────────────────── МОДАЛКА З УСІЄЮ ІНФОРМАЦІЄЮ ───────────────────────── */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#353535]/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-[2.5rem] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 border border-[#BDE5FF] shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#BDE5FF]/50 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">
                  Повна анкета викладача
                </span>
                <h3 className="text-2xl font-bold text-[#353535] mt-1">
                  {getDisplayName(selected)}
                </h3>
                <div className="mt-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusBadge(selected.status).cls}`}>
                    {getStatusBadge(selected.status).label}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="w-10 h-10 rounded-full bg-[#BDE5FF]/20 hover:bg-[#BDE5FF]/50 flex items-center justify-center text-[#353535]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Швидкі контакти */}
            {(selected.email || selected.phone || selected.telegram) && (
              <div className="flex flex-wrap gap-2">
                {selected.email && (
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-[#BDE5FF]/20 text-[#353535] hover:bg-[#BDE5FF]/40"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#53A6D8]" /> {selected.email}
                  </a>
                )}
                {selected.phone && (
                  <a
                    href={`tel:${selected.phone}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-[#BDE5FF]/20 text-[#353535] hover:bg-[#BDE5FF]/40"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#53A6D8]" /> {selected.phone}
                  </a>
                )}
                {selected.telegram && (
                  <a
                    href={`https://t.me/${String(selected.telegram).replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-[#53A6D8] text-white hover:bg-[#3f8dbe]"
                  >
                    <Send className="w-3.5 h-3.5" /> Написати в Telegram
                  </a>
                )}
              </div>
            )}

            {/* Усі поля з бази даних */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(selected)
                .filter(([key]) => key !== 'user_id')
                .map(([key, value]) => (
                  <div
                    key={key}
                    className="p-4 rounded-2xl bg-[#BDE5FF]/10 border border-[#BDE5FF]/40"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#53A6D8] mb-1">
                      {key.replaceAll('_', ' ')}
                    </p>
                    <p className="text-xs md:text-sm font-medium text-[#353535] break-words whitespace-pre-wrap">
                      {value === null || value === undefined || value === ''
                        ? '—'
                        : Array.isArray(value)
                        ? value.join(', ')
                        : key.includes('date') || key.includes('_at')
                        ? new Date(String(value)).toLocaleString('uk-UA')
                        : typeof value === 'object'
                        ? JSON.stringify(value, null, 2)
                        : String(value)}
                    </p>
                  </div>
                ))}
            </div>

            {/* Кнопки дій */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#BDE5FF]/50">
              <div className="flex flex-wrap gap-2">
                <button
                  disabled={loadingId === selected.id}
                  onClick={() => updateStatus(selected.id, 'approved')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" /> Схвалити
                </button>
                <button
                  disabled={loadingId === selected.id}
                  onClick={() => updateStatus(selected.id, 'new')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-[#353535] bg-[#BDE5FF]/30 hover:bg-[#BDE5FF]/60 disabled:opacity-50"
                >
                  <Clock className="w-4 h-4" /> На розгляд
                </button>
                <button
                  disabled={loadingId === selected.id}
                  onClick={() => updateStatus(selected.id, 'rejected')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 disabled:opacity-50"
                >
                  <UserX className="w-4 h-4" /> Відхилити
                </button>
              </div>

              <button
                disabled={loadingId === selected.id}
                onClick={() => deleteVolunteer(selected.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" /> Видалити
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}