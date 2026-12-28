"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Filter,
  Save,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface McqAnswerItem {
  type: string;
  question: string;
  selectedIndex: number;
  selectedText: string;
  correctIndex: number | null;
  correctText: string;
  isCorrect: boolean;
}

interface OpenAnswerItem {
  type: string;
  question: string;
  answer: string;
}

interface TestResult {
  id: string;
  teacher_email: string;
  teacher_name: string | null;
  subject: string;
  auto_score: number;
  auto_total: number;
  auto_passed: boolean;
  mcq_answers: Record<string, McqAnswerItem> | null;
  open_answers: Record<string, OpenAnswerItem> | null;
  manual_score: number | null;
  total_score: number | null;
  status: "failed_auto" | "pending_review" | "approved" | "rejected";
  created_at: string;
}

export function AdminTestResults() {
  const supabase = createClient();
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<
    "all" | "pending_review" | "approved" | "failed_auto" | "rejected"
  >("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [manualScores, setManualScores] = useState<Record<string, number>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const loadResults = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("teacher_test_results")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setResults(data as TestResult[]);
      const initialScores: Record<string, number> = {};
      for (const r of data as TestResult[]) {
        initialScores[r.id] = r.manual_score ?? 0;
      }
      setManualScores(initialScores);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadResults();
  }, []);

  const handleUpdate = async (
    item: TestResult,
    newStatus: "approved" | "rejected" | "pending_review"
  ) => {
    setSavingId(item.id);
    const mScore = Number(manualScores[item.id] ?? 0);
    const tScore = item.auto_score + mScore;

    const { error } = await supabase
      .from("teacher_test_results")
      .update({
        manual_score: mScore,
        total_score: tScore,
        status: newStatus,
      })
      .eq("id", item.id);

    if (!error) {
      setResults((prev) =>
        prev.map((r) =>
          r.id === item.id
            ? { ...r, manual_score: mScore, total_score: tScore, status: newStatus }
            : r
        )
      );
    }
    setSavingId(null);
  };

  const filtered = results.filter((r) => (filter === "all" ? true : r.status === filter));

  const statusBadge = (status: TestResult["status"]) => {
    switch (status) {
      case "approved":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> Схвалено
          </span>
        );
      case "pending_review":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="w-3.5 h-3.5" /> Очікує перевірки
          </span>
        );
      case "failed_auto":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <XCircle className="w-3.5 h-3.5" /> Не пройшов тест (&lt;3/4)
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
            <XCircle className="w-3.5 h-3.5" /> Відхилено
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#353535]">
            Результати тестування викладачів
          </h2>
          <p className="text-xs text-[#353535]/60 mt-1">
            Всього спроб: {results.length} • Очікують перевірки:{" "}
            {results.filter((r) => r.status === "pending_review").length}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4 text-[#53A6D8]" />
          {[
            { id: "all", label: "Усі" },
            { id: "pending_review", label: "На перевірці" },
            { id: "approved", label: "Схвалено" },
            { id: "failed_auto", label: "Не пройшли тест" },
            { id: "rejected", label: "Відхилено" },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id as typeof filter)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filter === btn.id
                  ? "bg-[#53A6D8] text-white"
                  : "bg-white border border-[#BDE5FF] text-[#353535]/70 hover:border-[#53A6D8]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-8 text-center text-sm text-[#353535]/60 bg-white rounded-3xl border border-[#BDE5FF]">
          Завантаження результатів...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-8 text-center text-sm text-[#353535]/60 bg-white rounded-3xl border border-[#BDE5FF]">
          Поки що немає результатів у цій категорії.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            const mcqList = item.mcq_answers ? Object.values(item.mcq_answers) : [];
            const openList = item.open_answers ? Object.values(item.open_answers) : [];
            const currentTotal = item.auto_score + Number(manualScores[item.id] ?? 0);

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-[#BDE5FF]/80 shadow-[0_8px_25px_rgba(83,166,216,0.06)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="w-full p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left hover:bg-[#F8FBFF]/60 transition"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-base text-[#353535]">
                        {item.teacher_name || "Без імені"}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#BDE5FF]/30 text-[#53A6D8] text-[11px] font-bold">
                        {item.subject}
                      </span>
                      {statusBadge(item.status)}
                    </div>
                    <div className="text-xs text-[#353535]/60">
                      {item.teacher_email} •{" "}
                      {new Date(item.created_at).toLocaleString("uk-UA")}
                    </div>
                  </div>

                  <div className="flex items-center gap-6 shrink-0">
                    <div className="text-right">
                      <div className="text-xs text-[#353535]/60">Тест</div>
                      <div className="font-bold text-sm text-[#353535]">
                        {item.auto_score} / {item.auto_total}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-[#353535]/60">Разом</div>
                      <div className="font-bold text-sm text-[#53A6D8]">
                        {item.total_score ?? currentTotal} / 10
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-[#53A6D8]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#53A6D8]" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-[#BDE5FF]/50 p-5 md:p-6 bg-[#F8FBFF]/50 space-y-6">
                    {/* ВСІ ТЕСТОВІ ПИТАННЯ ТА ВІДПОВІДІ */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#353535]/60">
                        Тестова частина (база + логіка)
                      </h3>
                      {mcqList.length > 0 ? (
                        <div className="space-y-3">
                          {mcqList.map((ans, idx) => (
                            <div
                              key={idx}
                              className={`p-4 rounded-2xl border space-y-1.5 ${
                                ans.isCorrect
                                  ? "bg-emerald-50/60 border-emerald-200"
                                  : "bg-red-50/60 border-red-200"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#53A6D8]">
                                  {ans.type === "logic" ? "Логіка" : "Профільне питання"}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 text-xs font-bold ${
                                    ans.isCorrect ? "text-emerald-700" : "text-red-700"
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
                              <p className="text-xs font-semibold text-[#353535]">
                                {idx + 1}. {ans.question}
                              </p>
                              <p className="text-xs text-[#353535]/80">
                                <strong>Відповідь кандидата:</strong> {ans.selectedText || "—"}
                              </p>
                              {!ans.isCorrect && (
                                <p className="text-xs text-emerald-800">
                                  <strong>Правильна відповідь:</strong> {ans.correctText || "—"}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-[#353535]/60">
                          Детальні відповіді на тести для цієї спроби ще не збережені.
                        </p>
                      )}
                    </div>

                    {/* ВСІ ВІДКРИТІ ПИТАННЯ ТА ВІДПОВІДІ */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#353535]/60">
                        Відкриті відповіді (пояснення та кейс)
                      </h3>
                      {openList.length > 0 ? (
                        <div className="space-y-3">
                          {openList.map((ans, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-2xl bg-white border border-[#BDE5FF]/60 space-y-2"
                            >
                              <div className="text-[11px] font-bold uppercase tracking-wider text-[#53A6D8]">
                                {ans.type === "explain" ? "Поясни просто" : "Кейс з учнем"}
                              </div>
                              <p className="text-xs font-semibold text-[#353535]/85">
                                {ans.question}
                              </p>
                              <p className="text-sm text-[#353535] whitespace-pre-wrap pt-2 border-t border-slate-100">
                                {ans.answer || "—"}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-[#353535]/60">
                          Відкриті відповіді відсутні.
                        </p>
                      )}
                    </div>

                    {/* ОЦІНЮВАННЯ ТА СТАТУС */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-[#BDE5FF]/50">
                      <div className="flex items-center gap-3">
                        <label className="text-xs font-bold text-[#353535]/75">
                          Бал за відкриті відповіді (0–6):
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={6}
                          value={manualScores[item.id] ?? 0}
                          onChange={(e) =>
                            setManualScores((prev) => ({
                              ...prev,
                              [item.id]: Math.max(0, Math.min(6, Number(e.target.value))),
                            }))
                          }
                          className="w-20 px-3 py-2 rounded-xl border border-[#BDE5FF] bg-white text-sm font-bold text-center"
                        />
                        <span className="text-xs text-[#353535]/60">
                          Загалом: <strong>{currentTotal}/10</strong>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={savingId === item.id}
                          onClick={() => handleUpdate(item, "approved")}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                        >
                          <Save className="w-3.5 h-3.5" />
                          Схвалити
                        </button>
                        <button
                          type="button"
                          disabled={savingId === item.id}
                          onClick={() => handleUpdate(item, "rejected")}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Відхилити
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}