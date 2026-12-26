'use client'

import { useState, useEffect, useMemo } from 'react'
import { Montserrat } from 'next/font/google'
import { createClient } from '@/lib/supabase/client'
import { InteractiveBackground } from '@/components/InteractiveBackground'
import {
  Link2,
  ArrowLeft,
  Trash2,
  ExternalLink,
  Sparkles,
  Filter,
  Search,
  CheckCircle2,
  Copy,
  Check,
  Users,
  GraduationCap,
  X,
} from 'lucide-react'
import Link from 'next/link'

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
})

function extractSubjects(raw: any): string[] {
  if (!raw) return []
  if (Array.isArray(raw)) return raw.map((s) => String(s).trim()).filter(Boolean)
  return String(raw)
    .split(/[,;/]+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function hasSubjectMatch(student: any, teacher: any): boolean {
  const sSubj = extractSubjects(student?.subjects || student?.subject).map((x) =>
    x.toLowerCase()
  )
  const tSubj = extractSubjects(teacher?.subjects || teacher?.subject).map((x) =>
    x.toLowerCase()
  )
  if (!sSubj.length || !tSubj.length) return false
  return sSubj.some((s) => tSubj.some((t) => t.includes(s) || s.includes(t)))
}

export default function AdminPairsPage() {
  const supabase = createClient()
  const [students, setStudents] = useState<any[]>([])
  const [volunteers, setVolunteers] = useState<any[]>([])
  const [pairs, setPairs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Вибір для швидкого матчингу
  const [selectedStudentId, setSelectedStudentId] = useState('')
  const [selectedVolunteerId, setSelectedVolunteerId] = useState('')
  const [pairSubject, setPairSubject] = useState('Математика')
  const [pairStream, setPairStream] = useState('Зимовий потік 2026')
  const [studentSearch, setStudentSearch] = useState('')
  const [teacherSearch, setTeacherSearch] = useState('')
  const [onlyUnpairedStudents, setOnlyUnpairedStudents] = useState(true)

  // Стан створення / копіювання
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [copiedPairId, setCopiedPairId] = useState<string | null>(null)

  // Фільтри та пошук для створених тандемів
  const [searchQuery, setSearchQuery] = useState('')
  const [filterSubject, setFilterSubject] = useState('Усі')
  const [filterStream, setFilterStream] = useState('Усі')

  useEffect(() => {
    async function loadData() {
      const [{ data: studentApps }, { data: volunteerApps }, { data: pairsData }] =
        await Promise.all([
          supabase
            .from('student_applications')
            .select('*')
            .order('created_at', { ascending: false }),
          supabase
            .from('volunteer_applications')
            .select('*')
            .order('created_at', { ascending: false }),
          supabase
            .from('teaching_pairs')
            .select('*, volunteer_applications(*), student_applications(*)')
            .order('created_at', { ascending: false }),
        ])
      if (studentApps) setStudents(studentApps)
      if (volunteerApps) setVolunteers(volunteerApps)
      if (pairsData) setPairs(pairsData)
      setLoading(false)
    }
    loadData()
  }, [supabase])

  // Підрахунок пар на кожного учня та викладача
  const studentPairsCount = useMemo(() => {
    const map: Record<string, number> = {}
    pairs.forEach((p) => {
      if (p.student_id) map[p.student_id] = (map[p.student_id] || 0) + 1
    })
    return map
  }, [pairs])

  const volunteerPairsCount = useMemo(() => {
    const map: Record<string, number> = {}
    pairs.forEach((p) => {
      if (p.volunteer_id) map[p.volunteer_id] = (map[p.volunteer_id] || 0) + 1
    })
    return map
  }, [pairs])

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId) || null,
    [students, selectedStudentId]
  )
  const selectedVolunteer = useMemo(
    () => volunteers.find((v) => v.id === selectedVolunteerId) || null,
    [volunteers, selectedVolunteerId]
  )

  const handleSelectStudent = (student: any) => {
    if (selectedStudentId === student.id) {
      setSelectedStudentId('')
      return
    }
    setSelectedStudentId(student.id)
    const subj = extractSubjects(student.subjects || student.subject)
    if (subj.length > 0) setPairSubject(subj[0])
  }

  const handleSelectVolunteer = (volunteer: any) => {
    if (selectedVolunteerId === volunteer.id) {
      setSelectedVolunteerId('')
      return
    }
    setSelectedVolunteerId(volunteer.id)
    if (!selectedStudent) {
      const subj = extractSubjects(volunteer.subjects || volunteer.subject)
      if (subj.length > 0) setPairSubject(subj[0])
    }
  }

  // Відфільтровані учні
  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      if (onlyUnpairedStudents && (studentPairsCount[s.id] || 0) > 0) return false
      if (!studentSearch.trim()) return true
      const q = studentSearch.toLowerCase()
      return (
        (s.full_name || '').toLowerCase().includes(q) ||
        (s.email || '').toLowerCase().includes(q) ||
        String(s.subjects || s.subject || '').toLowerCase().includes(q) ||
        String(s.grade || '').toLowerCase().includes(q)
      )
    })
  }, [students, studentSearch, onlyUnpairedStudents, studentPairsCount])

  // Відфільтровані та відсортовані викладачі (збіги по предмету — зверху)
  const filteredVolunteers = useMemo(() => {
    const list = volunteers.filter((v) => {
      if (!teacherSearch.trim()) return true
      const q = teacherSearch.toLowerCase()
      return (
        (v.full_name || '').toLowerCase().includes(q) ||
        (v.email || '').toLowerCase().includes(q) ||
        String(v.subjects || v.subject || '').toLowerCase().includes(q)
      )
    })

    if (selectedStudent) {
      return [...list].sort((a, b) => {
        const aMatch = hasSubjectMatch(selectedStudent, a) ? 1 : 0
        const bMatch = hasSubjectMatch(selectedStudent, b) ? 1 : 0
        if (bMatch !== aMatch) return bMatch - aMatch
        return (volunteerPairsCount[a.id] || 0) - (volunteerPairsCount[b.id] || 0)
      })
    }

    return [...list].sort(
      (a, b) => (volunteerPairsCount[a.id] || 0) - (volunteerPairsCount[b.id] || 0)
    )
  }, [volunteers, teacherSearch, selectedStudent, volunteerPairsCount])

  const handleCreatePair = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!selectedVolunteerId || !selectedStudentId) {
      setError('Обери і учня, і викладача зі списків вище.')
      return
    }

    setCreating(true)
    const { error: insertError } = await supabase.from('teaching_pairs').insert([
      {
        volunteer_id: selectedVolunteerId,
        student_id: selectedStudentId,
        subject: pairSubject.trim() || 'Загальний',
        stream: pairStream.trim() || 'Поточний потік',
      },
    ])

    if (insertError) {
      setError(
        'Помилка при створенні пари: ' +
          (insertError.message || 'можливо, такий тандем вже існує.')
      )
    } else {
      setSuccess(
        `Готово! З'єднано: ${selectedVolunteer?.full_name} ↔ ${selectedStudent?.full_name}`
      )
      setSelectedVolunteerId('')
      setSelectedStudentId('')
      const { data: pairsData } = await supabase
        .from('teaching_pairs')
        .select('*, volunteer_applications(*), student_applications(*)')
        .order('created_at', { ascending: false })
      if (pairsData) setPairs(pairsData)
    }
    setCreating(false)
  }

  const handleDeletePair = async (pairId: string) => {
    if (!confirm('Ви впевнені, що хочете розірвати цей тандем?')) return

    const { error } = await supabase.from('teaching_pairs').delete().eq('id', pairId)
    if (!error) {
      setPairs((prev) => prev.filter((p) => p.id !== pairId))
    }
  }

  const handleCopyIntro = async (p: any) => {
    const t = p.volunteer_applications
    const s = p.student_applications

    const studentGrade = s?.grade || 'не вказано'
    const studentLevel =
      s?.level || s?.knowledge_level || s?.current_level || 'не вказано'

    const text = [
      `Вітаю!`,
      `Надсилаю інформацію про сформовану навчальну пару в межах освітньої ініціативи «Плекаю» (PLEKAYOU).`,
      ``,
      `Інформація про навчання:`,
      `• Предмет: ${p.subject || '—'}`,
      `• Клас учня: ${studentGrade}`,
      `• Поточний рівень: ${studentLevel}`,
      `• Потік: ${p.stream || 'Поточний потік'}`,
      ``,
      `Викладач-волонтер:`,
      `• ПІБ: ${t?.full_name || '—'}`,
      t?.phone ? `• Телефон: ${t.phone}` : null,
      t?.telegram ? `• Telegram: ${t.telegram}` : null,
      t?.email ? `• Email: ${t.email}` : null,
      ``,
      `Учень:`,
      `• ПІБ: ${s?.full_name || '—'}`,
      s?.phone ? `• Телефон: ${s.phone}` : null,
      s?.telegram ? `• Telegram: ${s.telegram}` : null,
      s?.email ? `• Email: ${s.email}` : null,
      ``,
      `Прошу вас зв'язатися найближчим часом, щоб узгодити дату, час першого заняття та зручний формат комунікації.`,
      `Успішного навчання та продуктивної співпраці!`,
      ``,
      `З повагою,`,
      `Команда «Плекаю» (PLEKAYOU)`,
    ]
      .filter((line) => line !== null)
      .join('\n')

    await navigator.clipboard.writeText(text)
    setCopiedPairId(p.id)
    setTimeout(() => setCopiedPairId(null), 2000)
  }

  const availableStreams = Array.from(new Set(pairs.map((p) => p.stream).filter(Boolean)))

  const filteredPairs = pairs.filter((p) => {
    const teacherName = (p.volunteer_applications?.full_name || '').toLowerCase()
    const studentName = (p.student_applications?.full_name || '').toLowerCase()
    const query = searchQuery.toLowerCase()

    const matchesSearch = teacherName.includes(query) || studentName.includes(query)
    const matchesSubject =
      filterSubject === 'Усі' ||
      (p.subject || '').toLowerCase().includes(filterSubject.toLowerCase())
    const matchesStream = filterStream === 'Усі' || p.stream === filterStream

    return matchesSearch && matchesSubject && matchesStream
  })

  return (
    <div
      className={`${montserrat.variable} font-[family-name:var(--font-montserrat)] text-[#353535] bg-[#FFFFFF] relative overflow-hidden min-h-screen`}
    >
      <InteractiveBackground />

      <section className="relative pt-24 pb-8 px-6 max-w-7xl mx-auto z-10 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#53A6D8] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Назад до головної панелі
          </Link>
          <span className="px-4 py-1.5 rounded-full bg-[#BDE5FF]/30 text-[#53A6D8] text-[10px] font-bold uppercase tracking-wider">
            Розумний матчинг тандемів
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Управління навчальними парами
        </h1>
        <p className="text-sm md:text-base text-[#353535]/75 font-medium max-w-2xl leading-relaxed">
          Клікни на учня ліворуч — праворуч одразу піднімуться вгору викладачі, які підходять за предметом.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-28 relative z-10 space-y-10">
        {error && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
            {error}
          </div>
        )}
        {success && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> {success}
          </div>
        )}

        {/* ДВОКОЛОНКОВИЙ ПІДБІР ПАР */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ЛІВА КОЛОНКА: УЧНІ */}
          <div className="p-6 md:p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF] shadow-[0_15px_40px_rgba(83,166,216,0.08)] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold flex items-center gap-2">
                <Users className="w-5 h-5 text-[#53A6D8]" />
                Учні ({filteredStudents.length})
              </h2>
              <button
                type="button"
                onClick={() => setOnlyUnpairedStudents((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                  onlyUnpairedStudents
                    ? 'bg-[#53A6D8] text-white border-[#53A6D8]'
                    : 'bg-[#F8FBFF] text-[#353535]/70 border-[#BDE5FF]'
                }`}
              >
                {onlyUnpairedStudents ? 'Лише без пари' : 'Усі учні'}
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[#53A6D8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Пошук учня (ім'я, предмет, клас)..."
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
              />
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {filteredStudents.length === 0 ? (
                <p className="text-xs text-[#353535]/50 text-center py-10">
                  {onlyUnpairedStudents
                    ? 'Усі учні вже мають пару!'
                    : 'Учнів не знайдено.'}
                </p>
              ) : (
                filteredStudents.map((s) => {
                  const isSelected = selectedStudentId === s.id
                  const count = studentPairsCount[s.id] || 0
                  const subjText = extractSubjects(s.subjects || s.subject).join(', ')
                  return (
                    <div
                      key={s.id}
                      onClick={() => handleSelectStudent(s)}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all ${
                        isSelected
                          ? 'bg-[#EAF4FB] border-[#53A6D8] ring-2 ring-[#53A6D8]/25'
                          : 'bg-[#F8FBFF] border-[#BDE5FF]/50 hover:border-[#53A6D8]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-bold text-sm text-[#353535]">
                            {s.full_name || 'Без імені'}
                          </p>
                          <p className="text-[11px] text-[#353535]/70 mt-0.5">
                            {[s.grade, subjText || 'Предмет не вказано']
                              .filter(Boolean)
                              .join(' • ')}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            count === 0
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {count === 0 ? 'Без пари' : `${count} пар.`}
                        </span>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>

          {/* ПРАВА КОЛОНКА: ВИКЛАДАЧІ */}
          <div className="p-6 md:p-8 rounded-[2.5rem] bg-white border border-[#BDE5FF] shadow-[0_15px_40px_rgba(83,166,216,0.08)] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#53A6D8]" />
                Викладачі ({filteredVolunteers.length})
              </h2>
              {selectedStudent && (
                <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Збіги зверху
                </span>
              )}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[#53A6D8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={teacherSearch}
                onChange={(e) => setTeacherSearch(e.target.value)}
                placeholder="Пошук викладача (ім'я, предмет)..."
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-medium focus:outline-none focus:border-[#53A6D8]"
              />
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {filteredVolunteers.length === 0 ? (
                <p className="text-xs text-[#353535]/50 text-center py-10">
                  Викладачів не знайдено.
                </p>
              ) : (
                filteredVolunteers.map((v) => {
                  const isSelected = selectedVolunteerId === v.id
                  const isMatch = selectedStudent
                    ? hasSubjectMatch(selectedStudent, v)
                    : false
                  const count = volunteerPairsCount[v.id] || 0
                  const subjText = extractSubjects(v.subjects || v.subject).join(', ')
                  return (
                    <div
                      key={v.id}
                      onClick={() => handleSelectVolunteer(v)}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all ${
                        isSelected
                          ? 'bg-[#EAF4FB] border-[#53A6D8] ring-2 ring-[#53A6D8]/25'
                          : isMatch
                          ? 'bg-emerald-50/50 border-emerald-300 hover:border-emerald-500'
                          : 'bg-[#F8FBFF] border-[#BDE5FF]/50 hover:border-[#53A6D8]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-bold text-sm text-[#353535]">
                              {v.full_name || 'Без імені'}
                            </p>
                            {isMatch && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-bold uppercase">
                                Підходить
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#353535]/70 mt-0.5">
                            {subjText || 'Предмет не вказано'}
                          </p>
                        </div>
                        <span className="shrink-0 px-2.5 py-1 rounded-full bg-white border border-[#BDE5FF] text-[#53A6D8] text-[10px] font-bold">
                          {count} уч.
                        </span>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>

        {/* ПАНЕЛЬ З'ЄДНАННЯ ОБРАНОЇ ПАРИ */}
        <form
          onSubmit={handleCreatePair}
          className="p-6 md:p-8 rounded-[2.5rem] bg-[#EAF4FB]/70 border border-[#53A6D8]/40 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="px-4 py-2.5 rounded-2xl bg-white border border-[#BDE5FF] text-xs font-bold flex items-center gap-2">
              <span className="text-[#53A6D8]">Учень:</span>
              <span>{selectedStudent?.full_name || 'не обрано'}</span>
              {selectedStudent && (
                <button
                  type="button"
                  onClick={() => setSelectedStudentId('')}
                  className="text-[#353535]/40 hover:text-rose-500"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <span className="text-[#53A6D8] font-extrabold">↔</span>

            <div className="px-4 py-2.5 rounded-2xl bg-white border border-[#BDE5FF] text-xs font-bold flex items-center gap-2">
              <span className="text-[#53A6D8]">Викладач:</span>
              <span>{selectedVolunteer?.full_name || 'не обрано'}</span>
              {selectedVolunteer && (
                <button
                  type="button"
                  onClick={() => setSelectedVolunteerId('')}
                  className="text-[#353535]/40 hover:text-rose-500"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <input
              type="text"
              value={pairSubject}
              onChange={(e) => setPairSubject(e.target.value)}
              placeholder="Предмет"
              className="px-4 py-2.5 rounded-2xl bg-white border border-[#BDE5FF] text-xs font-bold w-40 focus:outline-none focus:border-[#53A6D8]"
            />

            <input
              type="text"
              value={pairStream}
              onChange={(e) => setPairStream(e.target.value)}
              placeholder="Потік"
              className="px-4 py-2.5 rounded-2xl bg-white border border-[#BDE5FF] text-xs font-bold w-44 focus:outline-none focus:border-[#53A6D8]"
            />
          </div>

          <button
            type="submit"
            disabled={!selectedStudentId || !selectedVolunteerId || creating}
            className="px-6 py-3.5 rounded-2xl text-xs font-bold text-white bg-[#53A6D8] hover:bg-[#3f8dbe] disabled:opacity-40 transition-all shadow-md flex items-center justify-center gap-2 shrink-0"
          >
            <Link2 className="w-4 h-4" />
            {creating ? 'З’єднання...' : "З'єднати пару"}
          </button>
        </form>

        {/* СПИСОК СТВОРЕНИХ ПАР */}
        <div className="p-6 md:p-10 rounded-[3rem] bg-white border border-[#BDE5FF]/60 shadow-[0_15px_40px_rgba(83,166,216,0.08)] space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#BDE5FF]/50 pb-5">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Link2 className="w-5 h-5 text-[#53A6D8]" />
              Створені тандеми ({filteredPairs.length} із {pairs.length})
            </h3>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#53A6D8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Пошук за прізвищем..."
                  className="pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-bold text-[#353535] focus:outline-none w-52"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-[#53A6D8]" />
                <select
                  value={filterSubject}
                  onChange={(e) => setFilterSubject(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-bold text-[#353535] focus:outline-none"
                >
                  <option value="Усі">Усі предмети</option>
                  <option value="Математика">Математика</option>
                  <option value="Українська мова">Українська мова</option>
                  <option value="Англійська мова">Англійська мова</option>
                  <option value="Історія України">Історія України</option>
                  <option value="Фізика">Фізика</option>
                  <option value="Хімія">Хімія</option>
                  <option value="Біологія">Біологія</option>
                </select>
              </div>

              <select
                value={filterStream}
                onChange={(e) => setFilterStream(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-[#F8FBFF] border border-[#BDE5FF] text-xs font-bold text-[#353535] focus:outline-none"
              >
                <option value="Усі">Усі потоки</option>
                {availableStreams.map((stream) => (
                  <option key={stream as string} value={stream as string}>
                    {stream as string}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <p className="text-xs text-[#353535]/50 text-center py-8">
              Завантаження тандемів...
            </p>
          ) : filteredPairs.length === 0 ? (
            <div className="text-center py-12 space-y-3 bg-[#F8FBFF] rounded-3xl border border-[#BDE5FF]/40">
              <Sparkles className="w-10 h-10 text-[#53A6D8]/50 mx-auto" />
              <h4 className="font-bold text-sm">Таких пар не знайдено</h4>
              <p className="text-xs text-[#353535]/60 max-w-sm mx-auto">
                Змініть параметри пошуку або оберіть учня й викладача вище, щоб створити пару.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPairs.map((p) => (
                <div
                  key={p.id}
                  className="p-6 rounded-3xl bg-[#F8FBFF] border border-[#BDE5FF]/50 space-y-4 hover:border-[#53A6D8] transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#53A6D8] px-3 py-1 rounded-full bg-white border border-[#BDE5FF]">
                      {p.subject}
                    </span>
                    <button
                      onClick={() => handleDeletePair(p.id)}
                      className="text-[#353535]/40 hover:text-red-500 transition-colors"
                      title="Розірвати пару"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-2xl bg-white border border-[#BDE5FF]/40 space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-[#353535]/50">
                        Викладач
                      </span>
                      <p className="font-bold">
                        {p.volunteer_applications?.full_name || 'Не вказано'}
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white border border-[#BDE5FF]/40 space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-[#353535]/50">
                        Учень
                      </span>
                      <p className="font-bold">
                        {p.student_applications?.full_name || 'Не вказано'}
                        {p.student_applications?.grade
                          ? ` (${p.student_applications.grade})`
                          : ''}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#BDE5FF]/40 flex items-center justify-between gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => handleCopyIntro(p)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#BDE5FF] text-[#53A6D8] font-bold hover:bg-[#53A6D8] hover:text-white transition-all flex items-center gap-1"
                    >
                      {copiedPairId === p.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Скопійовано
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Інтро
                        </>
                      )}
                    </button>

                    <a
                      href={`/teacher/${p.volunteer_id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-[#53A6D8] hover:underline flex items-center gap-1"
                    >
                      Кабінет <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}