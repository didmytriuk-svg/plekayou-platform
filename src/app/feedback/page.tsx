'use client'

import { InteractiveBackground } from '@/components/InteractiveBackground'
import { MessageSquareHeart, ExternalLink, Sparkles } from 'lucide-react'

const GOOGLE_FORM_URL = 'https://forms.gle/FY7ziBudtweVRzmi9'

export default function FeedbackPage() {
  return (
    <div className="font-sans text-[#353535] bg-[#FFFFFF] relative overflow-hidden min-h-screen flex items-center justify-center">
      <InteractiveBackground />

      <section className="relative z-10 max-w-2xl mx-auto px-6 py-24 w-full">
        <div className="p-10 md:p-14 rounded-[3rem] bg-white border border-[#BDE5FF] shadow-[0_15px_40px_rgba(83,166,216,0.08)] text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#BDE5FF]/20 to-transparent rounded-full blur-2xl pointer-events-none" />

          <div className="w-16 h-16 rounded-2xl bg-[#BDE5FF]/30 text-[#53A6D8] flex items-center justify-center mx-auto">
            <MessageSquareHeart className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#53A6D8]">
              <Sparkles className="w-3.5 h-3.5" />
              Зворотний зв’язок
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              Поділися своїм фідбеком
            </h1>
            <p className="text-sm md:text-base text-[#353535]/75 font-medium max-w-md mx-auto leading-relaxed">
              Нам важлива твоя думка про заняття, команду та платформу PLEKAYOU. Заповни коротку форму — це займе лише кілька хвилин.
            </p>
          </div>

          <div className="pt-4">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-bold text-white bg-[#53A6D8] hover:bg-[#3f8dbe] transition-all shadow-[0_10px_25px_rgba(83,166,216,0.3)]"
            >
              Відкрити Google-форму
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}