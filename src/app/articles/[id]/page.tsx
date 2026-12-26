import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Montserrat } from 'next/font/google'
import { createClient } from '@/lib/supabase/server'
import { ArrowLeft, BookOpen, Calendar } from 'lucide-react'
import { InteractiveBackground } from '@/components/InteractiveBackground'

export const revalidate = 0

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
})

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-bold text-[#353535]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

function ArticleContent({ content }: { content: string }) {
  const rawLines = content.replace(/\r\n/g, '\n').split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < rawLines.length) {
    const line = rawLines[i].trim()

    if (!line) {
      i++
      continue
    }

    // Заголовок ##
    if (line.startsWith('## ')) {
      elements.push(
        <h2
          key={`h2-${i}`}
          className="text-xl md:text-2xl font-extrabold text-[#353535] tracking-tight pt-6"
        >
          {line.replace(/^##\s+/, '')}
        </h2>
      )
      i++
      continue
    }

    // Таблиця Markdown (працює навіть якщо стоїть впритул до ##)
    if (
      line.startsWith('|') &&
      i + 1 < rawLines.length &&
      rawLines[i + 1].trim().startsWith('|') &&
      rawLines[i + 1].includes('---')
    ) {
      const tableLines: string[] = []
      while (i < rawLines.length && rawLines[i].trim().startsWith('|')) {
        tableLines.push(rawLines[i].trim())
        i++
      }

      const headers = tableLines[0]
        .split('|')
        .map((c) => c.trim())
        .filter(Boolean)

      const rows = tableLines.slice(2).map((row) =>
        row
          .split('|')
          .map((c) => c.trim())
          .filter(Boolean)
      )

      elements.push(
        <div
          key={`table-${i}`}
          className="overflow-x-auto rounded-2xl border border-[#BDE5FF]/70 my-4"
        >
          <table className="w-full text-left text-xs md:text-sm border-collapse">
            <thead className="bg-[#EAF4FB] text-[#53A6D8]">
              <tr>
                {headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-3 font-bold border-b border-[#BDE5FF]/70"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-[#BDE5FF]/40">
              {rows.map((r, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#F8FBFF]">
                  {r.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 font-medium">
                      {renderInlineBold(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      continue
    }

    // Маркований список
    if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < rawLines.length && rawLines[i].trim().startsWith('- ')) {
        items.push(rawLines[i].trim().replace(/^- /, ''))
        i++
      }
      elements.push(
        <ul key={`ul-${i}`} className="list-disc pl-6 space-y-2">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineBold(item)}</li>
          ))}
        </ul>
      )
      continue
    }

    // Нумерований список
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = []
      while (i < rawLines.length && /^\d+\.\s/.test(rawLines[i].trim())) {
        items.push(rawLines[i].trim().replace(/^\d+\.\s/, ''))
        i++
      }
      elements.push(
        <ol key={`ol-${i}`} className="list-decimal pl-6 space-y-2">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineBold(item)}</li>
          ))}
        </ol>
      )
      continue
    }

    // Звичайний абзац
    const paraLines: string[] = []
    while (
      i < rawLines.length &&
      rawLines[i].trim() &&
      !rawLines[i].trim().startsWith('## ') &&
      !rawLines[i].trim().startsWith('|') &&
      !rawLines[i].trim().startsWith('- ') &&
      !/^\d+\.\s/.test(rawLines[i].trim())
    ) {
      paraLines.push(rawLines[i].trim())
      i++
    }
    elements.push(<p key={`p-${i}`}>{renderInlineBold(paraLines.join(' '))}</p>)
  }

  return (
    <div className="space-y-4 text-sm md:text-base text-[#353535]/85 leading-relaxed">
      {elements}
    </div>
  )
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('id', id)
    .single()

  if (!article) {
    notFound()
  }

  return (
    <div
      className={`${montserrat.variable} font-[family-name:var(--font-montserrat)] text-[#353535] bg-[#FFFFFF] relative overflow-hidden min-h-screen`}
    >
      <InteractiveBackground />

      <article className="relative pt-24 pb-28 px-6 max-w-4xl mx-auto z-10 space-y-8">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#53A6D8] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Назад до блогу
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#53A6D8] bg-[#BDE5FF]/30 px-3.5 py-1.5 rounded-full">
              <BookOpen className="w-3.5 h-3.5" />
              {article.author || 'Команда Плекаю'}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#353535]/55">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(article.created_at).toLocaleDateString('uk-UA')}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {article.title}
          </h1>
        </header>

        <div className="p-8 md:p-12 rounded-[2.5rem] bg-white border border-[#BDE5FF]/60 shadow-[0_15px_40px_rgba(83,166,216,0.08)]">
          <ArticleContent content={article.content || article.excerpt || ''} />
        </div>
      </article>
    </div>
  )
}