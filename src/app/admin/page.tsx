'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { InteractiveBackground } from '@/components/InteractiveBackground'
import {
  ShieldCheck,
  Users,
  Calendar,
  Sparkles,
  BookOpen,
  LogOut,
  FileText,
  Clock,
  Search,
  Eye,
  X,
  CheckCircle2,
  XCircle,
  UserX,
  Trash2,
  Mail,
  Phone,
  Send,
  Timer,
  Save,
  ClipboardCheck,
  Link2,
  ArrowRight,
} from 'lucide-react'

type Application = Record<string, any> & { id: string | number }
type TabType = 'volunteers' | 'students'

interface McqAnswerItem {
  type: string
  question: string
  selectedIndex: number
  selectedText: string
  correctIndex: number | null
  correctText: string
  isCorrect: boolean
}

interface OpenAnswerItem {
  type: string
  question: string
  answer: string
}

interface TestResult {
  id: string
  teacher_email: string
  teacher_name: string | null
  subject: string
  auto_score: number
  auto_total: number
  auto_passed: boolean
  mcq_answers: Record<string, McqAnswerItem> | null
  open_answers: Record<string, OpenAnswerItem> | null
  manual_score: number | null
  total_score: number | null
  status: 'failed_auto' | 'pending_review' | 'approved' | 'rejected'
  created_at: string
}

export default function AdminDashboardPage() {
  const supabase = createClient()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<TabType>('volunteers')
  const [stats, setStats] = useState({
    volunteers: 0,
    students: 0,
    events: 0,
    opportunities: 0,
    articles: 0,
  })
  const [volunteersList, setVolunteersList] = useState<Application[]>([])
  const [studentsList, setStudentsList] = useState<Application[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState<{ item: Application; type: TabType } | null>(null)
  const [actionLoadingId, setActionLoadingId] = useState<string | number | null>(null)
  const [hoursInput, setHoursInput] = useState<string>('0')
  const [savingHours, setSavingHours] = useState(false)

  // Стан для результатів тестування в модалці
  const [teacherTests, setTeacherTests] = useState<TestResult[]>([])
  const [loadingTests, setLoadingTests] = useState(false)
  const [manualScores, setManualScores] = useState<Record<string, number>>({})
  const [savingTestId, setSavingTestId] = useState<string | null>(null)

  useEffect(() => {
    async function checkAuthAndFetchData() {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (!session) {
        router.push('/admin/login')
        return
      }

      try {
        const [
          { count: volCount },
          { count: stCount },
          { count: evCount },
          { count: oppCount },
          { count: artCount },
          { data: vols },
          { data: studs },
        ] = await Promise.all([
          supabase.from('volunteer_applications').select('*', { count: 'exact', head: true }),
          supabase.from('student_applications').select('*', { count: 'exact', head: true }),
          supabase.from('events').select('*', { count: 'exact', head: true }),
          supabase.from('opportunities').select('*', { count: 'exact', head: true }),
          supabase.from('articles').select('*', { count: 'exact', head: true }),
          supabase
            .from('volunteer_applications')
            .select('*')
            .order('created_at', { ascending: false }),
          supabase
            .from('student_applications')
            .select('*')
            .order('created_at', { ascending: false }),
        ])

        setStats({
          volunteers: volCount || 0,
          students: stCount || 0,
          events: evCount || 0,
          opportunities: oppCount || 0,
          articles: artCount || 0,
        })

        if (vols) setVolunteersList(vols)
        if (studs) setStudentsList(studs)
      } catch (err) {
        console.error('Error fetching admin data:', err)
      } finally {
        setLoading(false)
      }
    }

    checkAuthAndFetchData()
  }, [supabase, router])

  // Синхронізуємо години та підтягуємо результати тесту при відкритті модалки
  useEffect(() => {
    if (selected?.type === 'volunteers') {
      setHoursInput(String(selected.item.volunteer_hours ?? 0))

      const email = selected.item.email
      if (!email) {
        setTeacherTests([])
        return
      }

      setLoadingTests(true)
      supabase
        .from('teacher_test_results')
        .select('*')
        .eq('teacher_email', email)
        .order('created_at', { ascending: false })
        .then(({ data, error }) => {
          if (!error && data) {
            const list = data as TestResult[]
            setTeacherTests(list)
            const initial: Record<string, number> = {}
            for (const t of list) {
              initial[t.id] = t.manual_score ?? 0
            }
            setManualScores(initial)
          } else {
            setTeacherTests([])
          }
          setLoadingTests(false)
        })
    } else {
      setTeacherTests([])
    }
  }, [selected, supabase])

  const totalVolunteerHours = useMemo(() => {
    return volunteersList.reduce(
      (sum, v) => sum + (Number(v.volunteer_hours) || 0),
      0
    )
  }, [volunteersList])

  const currentList = activeTab === 'volunteers' ? volunteersList : studentsList

  const filteredList = useMemo(() => {
    return currentList.filter((item) => {
      const st = (item.status || 'new').toLowerCase()
      if (statusFilter !== 'all' && st !== statusFilter) return false

      if (!search.trim()) return true
      const q = search.toLowerCase()
      return Object.values(item).some((val) =>
        val ? String(val).toLowerCase().includes(q) : false
      )
    })
  }, [currentList, search, statusFilter])

  const saveVolunteerHours = async (id: string | number, rawValue: string) => {
    const parsed = parseFloat(rawValue.replace(',', '.'))
    if (isNaN(parsed) || parsed < 0) {
      alert('Введи коректне число годин (наприклад: 5 або 1.5)')
      return
    }

    setSavingHours(true)
    const { error } = await supabase
      .from('volunteer_applications')
      .update({ volunteer_hours: parsed })
      .eq('id', id)

    if (!error) {
      setVolunteersList((prev) =>
        prev.map((v) => (v.id === id ? { ...v, volunteer_hours: parsed } : v))
      )
      if (selected?.item.id === id && selected.type === 'volunteers') {
        setSelected({
          item: { ...selected.item, volunteer_hours: parsed },
          type: 'volunteers',
        })
      }
      setHoursInput(String(parsed))
    } else {
      alert('Не вдалося зберегти години: ' + error.message)
    }
    setSavingHours(false)
  }

  const updateTestResult = async (
    test: TestResult,
    newStatus: 'approved' | 'rejected'
  ) => {
    setSavingTestId(test.id)
    const mScore = Number(manualScores[test.id] ?? 0)
    const tScore = test.auto_score + mScore

    const { error } = await supabase
      .from('teacher_test_results')
      .update({
        manual_score: mScore,
        total_score: tScore,
        status: newStatus,
      })
      .eq('id', test.id)

    if (!error) {
      setTeacherTests((prev) =>
        prev.map((t) =>
          t.id === test.id
            ? { ...t, manual_score: mScore, total_score: tScore, status: newStatus }
            : t
        )
      )
    } else {
      alert('Не вдалося зберегти оцінку тесту: ' + error.message)
    }
    setSavingTestId(null)
  }

  const updateStatus = async (id: string | number, newStatus: string, type: TabType) => {
    setActionLoadingId(id)

    if (type === 'volunteers' && (newStatus === 'approved' || newStatus === 'active_cabinet')) {
      const vol = volunteersList.find((v) => v.id === id)
      if (!vol?.email) {
        alert('У цієї заявки не вказаний email!')
        setActionLoadingId(null)
        return
      }

      try {
        const res = await fetch('/api/admin/activate-teacher', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: vol.id,
            email: vol.email,
            full_name: vol.full_name,
          }),
        })
        const result = await res.json()

        if (!res.ok) {
          alert('Помилка активації кабінету: ' + (result.error || 'невідома помилка'))
          setActionLoadingId(null)
          return
        }

        setVolunteersList((prev) =>
          prev.map((v) =>
            v.id === id
              ? {
                  ...v,
                  status: 'active_cabinet',
                  ...(result.password ? { generated_password: result.password } : {}),
                }
              : v
          )
        )
        if (selected?.item.id === id && selected.type === type) {
          setSelected({
            item: {
              ...selected.item,
              status: 'active_cabinet',
              ...(result.password ? { generated_password: result.password } : {}),
            },
            type,
          })
        }

        if (result.alreadyExists) {
          alert(
            `Кабінет активовано (статус: active_cabinet)!\nКористувач ${result.email} уже існував у Supabase Auth.`
          )
        } else {
          alert(
            `Кабінет викладача створено та активовано!\n\nEmail: ${result.email}\nЗгенерований пароль: ${result.password}\n\nСкопіюй і надішли викладачу!`
          )
        }
      } catch (err: any) {
        alert('Помилка запиту: ' + err.message)
      }

      setActionLoadingId(null)
      return
    }

    const table = type === 'volunteers' ? 'volunteer_applications' : 'student_applications'
    const { error } = await supabase
      .from(table)
      .update({ status: newStatus })
      .eq('id', id)

    if (!error) {
      if (type === 'volunteers') {
        setVolunteersList((prev) =>
          prev.map((v) => (v.id === id ? { ...v, status: newStatus } : v))
        )
      } else {
        setStudentsList((prev) =>
          prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
        )
      }
      if (selected?.item.id === id && selected.type === type) {
        setSelected({ item: { ...selected.item, status: newStatus }, type })
      }
    } else {
      alert('Не вдалося оновити статус: ' + error.message)
    }
    setActionLoadingId(null)
  }

  const deleteApplication = async (id: string | number, type: TabType) => {
    const label = type === 'volunteers' ? 'викладача' : 'учня'
    if (!confirm(`Точно видалити цю заявку ${label}?`)) return
    setActionLoadingId(id)
    const table = type === 'volunteers' ? 'volunteer_applications' : 'student_applications'
    const { error } = await supabase.from(table).delete().eq('id', id)

    if (!error) {
      if (type === 'volunteers') {
        setVolunteersList((prev) => prev.filter((v) => v.id !== id))
        setStats((prev) => ({ ...prev, volunteers: Math.max(0, prev.volunteers - 1) }))
      } else {
        setStudentsList((prev) => prev.filter((s) => s.id !== id))
        setStats((prev) => ({ ...prev, students: Math.max(0, prev.students - 1) }))
      }
      if (selected?.item.id === id && selected.type === type) setSelected(null)
    } else {
      alert('Не вдалося видалити: ' + error.message)
    }
    setActionLoadingId(null)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  const getStatusBadge = (status?: string) => {
    const s = (status || 'new').toLowerCase()
    if (s === 'approved' || s === 'active' || s === 'active_cabinet') {
      return {
        label: status || 'Схвалено',
        cls: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      }
    }
    if (s === 'rejected') {
      return {
        label: 'Відхилено',
        cls: 'bg-rose-50 text-rose-700 border border-rose-200',
      }
    }
    return {
      label: status || 'Нова',
      cls: 'bg-[#BDE5FF]/25 text-[#53A6D8] border border-[#BDE5FF]',
    }
  }

  const getTestStatusBadge = (status: TestResult['status']) => {
    switch (status) {
      case 'approved':
        return {
          label: 'Схвалено',
          cls: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
        }
      case 'pending_review':
        return {
          label: 'Очікує перевірки',
          cls: 'bg-blue-50 text-blue-700 border border-blue-200',
        }
      case 'failed_auto':
        return {
          label: 'Не пройшов тест (<3/4)',
          cls: 'bg-amber-50 text-amber-700 border border-amber-200',
        }
      case 'rejected':
        return {
          label: 'Відхилено',
          cls: 'bg-rose-50 text-rose-700 border border-rose-200',
        }
    }
  }

  const getDisplayName = (item: Application) =>
    item.full_name ||
    item.name ||
    `${item.first_name || ''} ${item.last_name || ''}`.trim() ||
    'Без імені'

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFFFF] text-[#53A6D8] font-bold text-sm">
        Завантаження панелі керування...
      </div>
    )
  }

  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] relative overflow-hidden min-h-screen flex flex-col">
      <InteractiveBackground />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 flex-grow w-full space-y-10">
        {/* ───────────────────────── ШАПКА ───────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-[2.5rem] bg-[#EAF4FB]/60 border border-[#BDE5FF]/60 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#53A6D8] text-white flex items-center justify-center shadow-md shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Панель Адміністратора
              </h1>
              <p className="text-xs text-[#353535]/70">
                Повноцінне керування контентом, заявками та волонтерськими годинами PLEKAYOU
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/pairs"
              className="px-5 py-3 rounded-2xl bg-white border border-[#BDE5FF] text-[#53A6D8] font-bold text-xs hover:bg-[#BDE5FF]/20 transition-all shadow-sm"
            >
              Керування парами
            </Link>
            <button
              onClick={handleLogout}
              className="px-5 py-3 rounded-2xl bg-red-50 border border-red-200 text-red-600 font-bold text-xs hover:bg-red-100 transition-all shadow-sm flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Вийти
            </button>
          </div>
        </div>

        {/* ───────────────────────── ШВИДКИЙ ДОСТУП ДО РОЗДІЛІВ (CMS) ───────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/admin/pairs"
            className="group p-6 rounded-[2rem] bg-white border border-[#BDE5FF] hover:border-[#53A6D8] hover:shadow-md transition-all flex items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="w-9 h-9 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center mb-2">
                <Link2 className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base">Пари</h3>
              <p className="text-xs text-[#353535]/65">Матчинг учнів і викладачів</p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#53A6D8] group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>

          <Link
            href="/admin/events"
            className="group p-6 rounded-[2rem] bg-white border border-[#BDE5FF] hover:border-[#53A6D8] hover:shadow-md transition-all flex items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="w-9 h-9 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center mb-2">
                <Calendar className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base">Події</h3>
              <p className="text-xs text-[#353535]/65">Додати / видалити заходи</p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#53A6D8] group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>

          <Link
            href="/admin/opportunities"
            className="group p-6 rounded-[2rem] bg-white border border-[#BDE5FF] hover:border-[#53A6D8] hover:shadow-md transition-all flex items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="w-9 h-9 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center mb-2">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base">Можливості</h3>
              <p className="text-xs text-[#353535]/65">Гранти, обміни, курси</p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#53A6D8] group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>

          <Link
            href="/admin/articles"
            className="group p-6 rounded-[2rem] bg-white border border-[#BDE5FF] hover:border-[#53A6D8] hover:shadow-md transition-all flex items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="w-9 h-9 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center mb-2">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base">Блог</h3>
              <p className="text-xs text-[#353535]/65">Публікація нових статей</p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#53A6D8] group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>
        </div>

        {/* ───────────────────────── СТАТИСТИКА ───────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          <div
            onClick={() => setActiveTab('volunteers')}
            className="cursor-pointer p-6 rounded-[2rem] bg-white border border-[#BDE5FF]/60 hover:border-[#53A6D8] transition-all shadow-sm space-y-2"
          >
            <div className="w-10 h-10 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-3xl font-extrabold">{stats.volunteers}</div>
            <p className="text-[11px] font-bold text-[#353535]/60 uppercase tracking-wider">
              Волонтери
            </p>
          </div>

          <div className="p-6 rounded-[2rem] bg-[#EAF4FB]/50 border border-[#53A6D8]/40 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#53A6D8] text-white flex items-center justify-center">
              <Timer className="w-5 h-5" />
            </div>
            <div className="text-3xl font-extrabold text-[#53A6D8]">
              {Number.isInteger(totalVolunteerHours)
                ? totalVolunteerHours
                : totalVolunteerHours.toFixed(1)}
            </div>
            <p className="text-[11px] font-bold text-[#353535]/60 uppercase tracking-wider">
              Усього годин
            </p>
          </div>

          <div
            onClick={() => setActiveTab('students')}
            className="cursor-pointer p-6 rounded-[2rem] bg-white border border-[#BDE5FF]/60 hover:border-[#53A6D8] transition-all shadow-sm space-y-2"
          >
            <div className="w-10 h-10 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="text-3xl font-extrabold">{stats.students}</div>
            <p className="text-[11px] font-bold text-[#353535]/60 uppercase tracking-wider">
              Учні
            </p>
          </div>

          <Link
            href="/admin/events"
            className="p-6 rounded-[2rem] bg-white border border-[#BDE5FF]/60 hover:border-[#53A6D8] transition-all shadow-sm space-y-2 block"
          >
            <div className="w-10 h-10 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="text-3xl font-extrabold">{stats.events}</div>
            <p className="text-[11px] font-bold text-[#353535]/60 uppercase tracking-wider">
              Події
            </p>
          </Link>

          <Link
            href="/admin/opportunities"
            className="p-6 rounded-[2rem] bg-white border border-[#BDE5FF]/60 hover:border-[#53A6D8] transition-all shadow-sm space-y-2 block"
          >
            <div className="w-10 h-10 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-3xl font-extrabold">{stats.opportunities}</div>
            <p className="text-[11px] font-bold text-[#353535]/60 uppercase tracking-wider">
              Можливості
            </p>
          </Link>

          <Link
            href="/admin/articles"
            className="p-6 rounded-[2rem] bg-white border border-[#BDE5FF]/60 hover:border-[#53A6D8] transition-all shadow-sm space-y-2 block"
          >
            <div className="w-10 h-10 rounded-xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div className="text-3xl font-extrabold">{stats.articles}</div>
            <p className="text-[11px] font-bold text-[#353535]/60 uppercase tracking-wider">
              Статті
            </p>
          </Link>
        </div>

        {/* ───────────────────────── СПИСОК ЗАЯВОК ───────────────────────── */}
        <div className="p-6 md:p-8 rounded-[3rem] bg-white border border-[#BDE5FF]/60 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center gap-3 border-b border-[#BDE5FF]/40 pb-5">
            <button
              onClick={() => {
                setActiveTab('volunteers')
                setSearch('')
                setStatusFilter('all')
              }}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'volunteers'
                  ? 'bg-[#53A6D8] text-white shadow-sm'
                  : 'bg-[#F8FBFF] text-[#353535]/70 border border-[#BDE5FF]/60 hover:border-[#53A6D8]'
              }`}
            >
              <Users className="w-4 h-4" />
              Волонтери ({volunteersList.length})
            </button>

            <button
              onClick={() => {
                setActiveTab('students')
                setSearch('')
                setStatusFilter('all')
              }}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'students'
                  ? 'bg-[#53A6D8] text-white shadow-sm'
                  : 'bg-[#F8FBFF] text-[#353535]/70 border border-[#BDE5FF]/60 hover:border-[#53A6D8]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Учні ({studentsList.length})
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">
                {activeTab === 'volunteers'
                  ? `Усі заявки волонтерів (${filteredList.length})`
                  : `Усі заявки учнів (${filteredList.length})`}
              </h2>
              <p className="text-xs text-[#353535]/60 mt-1">
                Натисни на заявку, щоб переглянути всю анкету, результати тесту, змінити статус або волонтерські години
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
                className="px-4 py-2.5 rounded-2xl border border-[#BDE5FF] text-xs font-bold text-[#353535] bg-white focus:outline-none focus:border-[#53A6D8]"
              >
                <option value="all">Усі статуси</option>
                <option value="new">Нові</option>
                <option value="active_cabinet">active_cabinet</option>
                <option value="approved">Схвалені</option>
                <option value="rejected">Відхилені</option>
              </select>
            </div>
          </div>

          {filteredList.length === 0 ? (
            <p className="text-xs text-[#353535]/60 py-8 text-center">
              Заявок за вашим фільтром не знайдено.
            </p>
          ) : (
            <div className="space-y-3">
              {filteredList.map((item) => {
                const badge = getStatusBadge(item.status)
                const subj = item.subjects || item.subject
                const hours = Number(item.volunteer_hours) || 0

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelected({ item, type: activeTab })}
                    className="cursor-pointer p-5 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF]/40 hover:border-[#53A6D8] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-sm text-[#353535]">
                        {getDisplayName(item)}
                      </div>
                      <div className="text-xs text-[#353535]/70">
                        {[
                          item.email,
                          item.phone,
                          item.grade ? `Клас: ${item.grade}` : null,
                          subj
                            ? `Предмети: ${Array.isArray(subj) ? subj.join(', ') : subj}`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' • ')}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {activeTab === 'volunteers' && (
                        <span className="px-3 py-1 rounded-full bg-white border border-[#53A6D8]/40 text-[#53A6D8] text-xs font-bold flex items-center gap-1">
                          <Timer className="w-3.5 h-3.5" /> {hours} год
                        </span>
                      )}

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${badge.cls}`}
                      >
                        <Clock className="w-3.5 h-3.5" /> {badge.label}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelected({ item, type: activeTab })
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-white border border-[#BDE5FF] text-[#53A6D8] text-xs font-bold flex items-center gap-1 hover:bg-[#BDE5FF]/20 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" /> Деталі
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>

      {/* ───────────────────────── МОДАЛКА З ПОВНОЮ АНКЕТОЮ ───────────────────────── */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#353535]/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-[2.5rem] max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 md:p-8 border border-[#BDE5FF] shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#BDE5FF]/50 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">
                  {selected.type === 'volunteers'
                    ? 'Повна анкета викладача'
                    : 'Повна анкета учня'}
                </span>
                <h3 className="text-2xl font-extrabold text-[#353535] mt-1">
                  {getDisplayName(selected.item)}
                </h3>
                <div className="mt-2">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                      getStatusBadge(selected.item.status).cls
                    }`}
                  >
                    {getStatusBadge(selected.item.status).label}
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

            {/* Блок керування волонтерськими годинами */}
            {selected.type === 'volunteers' && (
              <div className="p-4 rounded-2xl bg-[#EAF4FB]/60 border border-[#53A6D8]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#53A6D8] text-white flex items-center justify-center shrink-0">
                    <Timer className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#53A6D8]">
                      Волонтерські години
                    </p>
                    <p className="text-xs text-[#353535]/70">
                      Можна вводити дробові числа (напр. 1.5)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={hoursInput}
                    onChange={(e) => setHoursInput(e.target.value)}
                    className="w-24 px-3 py-2 rounded-xl border border-[#BDE5FF] bg-white text-sm font-bold text-[#353535] focus:outline-none focus:border-[#53A6D8]"
                  />
                  <button
                    type="button"
                    disabled={savingHours}
                    onClick={() => saveVolunteerHours(selected.item.id, hoursInput)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#53A6D8] text-white text-xs font-bold hover:bg-[#3f8dbe] disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    {savingHours ? 'Збереження...' : 'Зберегти'}
                  </button>
                </div>
              </div>
            )}

            {(selected.item.email || selected.item.phone || selected.item.telegram) && (
              <div className="flex flex-wrap gap-2">
                {selected.item.email && (
                  <a
                    href={`mailto:${selected.item.email}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-[#BDE5FF]/20 text-[#353535] hover:bg-[#BDE5FF]/40"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#53A6D8]" /> {selected.item.email}
                  </a>
                )}
                {selected.item.phone && (
                  <a
                    href={`tel:${selected.item.phone}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-[#BDE5FF]/20 text-[#353535] hover:bg-[#BDE5FF]/40"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#53A6D8]" /> {selected.item.phone}
                  </a>
                )}
                {selected.item.telegram && (
                  <a
                    href={`https://t.me/${String(selected.item.telegram).replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-[#53A6D8] text-white hover:bg-[#3f8dbe]"
                  >
                    <Send className="w-3.5 h-3.5" /> Telegram
                  </a>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(selected.item)
                .filter(([key]) => key !== 'user_id')
                .map(([key, value]) => (
                  <div
                    key={key}
                    className="p-4 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF]/40"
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

            {/* ─────────── РЕЗУЛЬТАТИ ТЕСТУВАННЯ ВИКЛАДАЧА ─────────── */}
            {selected.type === 'volunteers' && (
              <div className="pt-4 border-t border-[#BDE5FF]/50 space-y-4">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-[#53A6D8]" />
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#353535]">
                    Результати тестування
                  </h4>
                </div>

                {loadingTests ? (
                  <div className="p-4 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF]/40 text-xs text-[#353535]/60">
                    Завантаження відповідей тесту...
                  </div>
                ) : teacherTests.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-[#F8FBFF] border border-[#BDE5FF]/40 text-xs text-[#353535]/60">
                    Цей кандидат ще не проходив тестування (або обрав «Інший предмет»).
                  </div>
                ) : (
                  <div className="space-y-4">
                    {teacherTests.map((test) => {
                      const tBadge = getTestStatusBadge(test.status)
                      const mcqList = test.mcq_answers ? Object.values(test.mcq_answers) : []
                      const openList = test.open_answers ? Object.values(test.open_answers) : []
                      const currentTotal = test.auto_score + Number(manualScores[test.id] ?? 0)

                      return (
                        <div
                          key={test.id}
                          className="p-5 rounded-3xl bg-[#F8FBFF] border border-[#BDE5FF] space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#BDE5FF]/50 pb-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-sm text-[#353535]">
                                {test.subject}
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${tBadge.cls}`}
                              >
                                {tBadge.label}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-[#53A6D8]">
                              Тест: {test.auto_score}/{test.auto_total} • Разом:{' '}
                              {test.total_score ?? currentTotal}/10
                            </div>
                          </div>

                          {/* Тестові питання (mcq + logic) */}
                          {mcqList.length > 0 && (
                            <div className="space-y-2.5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#353535]/60">
                                Тестова частина (база + логіка)
                              </p>
                              {mcqList.map((ans, idx) => (
                                <div
                                  key={idx}
                                  className={`p-3.5 rounded-2xl border text-xs space-y-1 ${
                                    ans.isCorrect
                                      ? 'bg-emerald-50/70 border-emerald-200'
                                      : 'bg-rose-50/70 border-rose-200'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-bold uppercase text-[10px] text-[#53A6D8]">
                                      {ans.type === 'logic' ? 'Логіка' : 'Профільне'}
                                    </span>
                                    <span
                                      className={`inline-flex items-center gap-1 font-bold text-[11px] ${
                                        ans.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                                      }`}
                                    >
                                      {ans.isCorrect ? (
                                        <>
                                          <CheckCircle2 className="w-3.5 h-3.5" /> Правильно
                                        </>
                                      ) : (
                                        <>
                                          <XCircle className="w-3.5 h-3.5" /> Помилка
                                        </>
                                      )}
                                    </span>
                                  </div>
                                  <p className="font-semibold text-[#353535]">
                                    {idx + 1}. {ans.question}
                                  </p>
                                  <p className="text-[#353535]/85">
                                    <strong>Відповідь:</strong> {ans.selectedText || '—'}
                                  </p>
                                  {!ans.isCorrect && (
                                    <p className="text-emerald-800">
                                      <strong>Правильно:</strong> {ans.correctText || '—'}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Відкриті відповіді (explain + case) */}
                          {openList.length > 0 && (
                            <div className="space-y-2.5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#353535]/60">
                                Відкриті відповіді (пояснення та кейс)
                              </p>
                              {openList.map((ans, idx) => (
                                <div
                                  key={idx}
                                  className="p-3.5 rounded-2xl bg-white border border-[#BDE5FF]/60 space-y-1.5"
                                >
                                  <span className="text-[10px] font-bold uppercase text-[#53A6D8]">
                                    {ans.type === 'explain' ? 'Поясни просто' : 'Кейс з учнем'}
                                  </span>
                                  <p className="text-xs font-semibold text-[#353535]/85">
                                    {ans.question}
                                  </p>
                                  <p className="text-xs md:text-sm text-[#353535] whitespace-pre-wrap pt-1 border-t border-slate-100">
                                    {ans.answer || '—'}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Ручне оцінювання відкритих відповідей */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#BDE5FF]/40">
                            <div className="flex items-center gap-2">
                              <label className="text-xs font-bold text-[#353535]/75">
                                Бал за відкриті (0–6):
                              </label>
                              <input
                                type="number"
                                min={0}
                                max={6}
                                value={manualScores[test.id] ?? 0}
                                onChange={(e) =>
                                  setManualScores((prev) => ({
                                    ...prev,
                                    [test.id]: Math.max(0, Math.min(6, Number(e.target.value))),
                                  }))
                                }
                                className="w-16 px-2 py-1.5 rounded-xl border border-[#BDE5FF] bg-white text-xs font-bold text-center"
                              />
                              <span className="text-xs text-[#353535]/60">
                                Всього: <strong>{currentTotal}/10</strong>
                              </span>
                            </div>

                            <div className="flex gap-2">
                              <button
                                type="button"
                                disabled={savingTestId === test.id}
                                onClick={() => updateTestResult(test, 'approved')}
                                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold disabled:opacity-50"
                              >
                                Зарахувати тест
                              </button>
                              <button
                                type="button"
                                disabled={savingTestId === test.id}
                                onClick={() => updateTestResult(test, 'rejected')}
                                className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-bold disabled:opacity-50"
                              >
                                Відхилити тест
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#BDE5FF]/50">
              <div className="flex flex-wrap gap-2">
                <button
                  disabled={actionLoadingId === selected.item.id}
                  onClick={() => updateStatus(selected.item.id, 'approved', selected.type)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" /> Схвалити
                </button>
                <button
                  disabled={actionLoadingId === selected.item.id}
                  onClick={() => updateStatus(selected.item.id, 'new', selected.type)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-[#353535] bg-[#BDE5FF]/30 hover:bg-[#BDE5FF]/60 disabled:opacity-50"
                >
                  <Clock className="w-4 h-4" /> На розгляд
                </button>
                <button
                  disabled={actionLoadingId === selected.item.id}
                  onClick={() => updateStatus(selected.item.id, 'rejected', selected.type)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 disabled:opacity-50"
                >
                  <UserX className="w-4 h-4" /> Відхилити
                </button>
              </div>

              <button
                disabled={actionLoadingId === selected.item.id}
                onClick={() => deleteApplication(selected.item.id, selected.type)}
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