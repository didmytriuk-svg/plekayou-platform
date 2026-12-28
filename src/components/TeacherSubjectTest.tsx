"use client";

import React, { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface Question {
  id: string;
  subject: string;
  question_type: "mcq" | "logic" | "explain" | "case";
  question: string;
  options: string[] | null;
  correct_index: number | null;
  max_score: number;
}

interface TeacherSubjectTestProps {
  selectedSubjects: string[];
  teacherEmail: string;
  teacherName: string;
  onComplete: (results: {
    subject: string;
    autoScore: number;
    autoTotal: number;
    autoPassed: boolean;
  }[]) => void;
}

export function TeacherSubjectTest({
  selectedSubjects,
  teacherEmail,
  teacherName,
  onComplete,
}: TeacherSubjectTestProps) {
  const supabase = createClient();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [openAnswers, setOpenAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const { data, error } = await supabase
        .from("teacher_test_questions")
        .select("*")
        .in("subject", selectedSubjects);

      if (error) {
        setError("Не вдалося завантажити запитання.");
      } else {
        setQuestions((data as Question[]) || []);
      }
      setLoading(false);
    }

    if (selectedSubjects.length > 0) load();
    else setLoading(false);
  }, [selectedSubjects]);

  const grouped = selectedSubjects.reduce<Record<string, Question[]>>((acc, s) => {
    acc[s] = questions.filter((q) => q.subject === s);
    return acc;
  }, {});

  const allAnswered =
    questions.length > 0 &&
    questions.every((q) => {
      if (q.question_type === "mcq" || q.question_type === "logic") {
        return mcqAnswers[q.id] !== undefined;
      }
      return (openAnswers[q.id] || "").trim().length >= 15;
    });

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);

    const summary = [];

    for (const subject of selectedSubjects) {
      const subjectQs = grouped[subject] || [];
      if (subjectQs.length === 0) continue;

      const autoQs = subjectQs.filter(
        (q) => q.question_type === "mcq" || q.question_type === "logic"
      );
      const openQs = subjectQs.filter(
        (q) => q.question_type === "explain" || q.question_type === "case"
      );

      let autoScore = 0;
      const savedMcq: Record<
        string,
        {
          type: string;
          question: string;
          selectedIndex: number;
          selectedText: string;
          correctIndex: number | null;
          correctText: string;
          isCorrect: boolean;
        }
      > = {};

      for (const q of autoQs) {
        const selectedIndex = mcqAnswers[q.id];
        const isCorrect = selectedIndex === q.correct_index;
        if (isCorrect) autoScore += 1;

        savedMcq[q.id] = {
          type: q.question_type,
          question: q.question,
          selectedIndex,
          selectedText: q.options ? q.options[selectedIndex] : "",
          correctIndex: q.correct_index,
          correctText:
            q.options && q.correct_index !== null ? q.options[q.correct_index] : "",
          isCorrect,
        };
      }

      const autoTotal = autoQs.length;
      const autoPassed = autoScore >= Math.ceil(autoTotal * 0.75);

      const savedOpen: Record<string, { type: string; question: string; answer: string }> = {};
      for (const q of openQs) {
        savedOpen[q.id] = {
          type: q.question_type,
          question: q.question,
          answer: (openAnswers[q.id] || "").trim(),
        };
      }

      const { error: insertError } = await supabase.from("teacher_test_results").insert({
        teacher_email: teacherEmail,
        teacher_name: teacherName,
        subject,
        auto_score: autoScore,
        auto_total: autoTotal,
        auto_passed: autoPassed,
        mcq_answers: savedMcq,
        open_answers: savedOpen,
        status: autoPassed ? "pending_review" : "failed_auto",
      });

      if (insertError) {
        setError("Не вдалося зберегти результат. Спробуй ще раз.");
        setSubmitting(false);
        return;
      }

      summary.push({ subject, autoScore, autoTotal, autoPassed });
    }

    setSubmitting(false);
    onComplete(summary);
  }

  const badgeLabel = (type: Question["question_type"]) => {
    switch (type) {
      case "mcq":
        return { text: "Профільне питання", cls: "bg-blue-50 text-blue-700" };
      case "logic":
        return { text: "Логіка", cls: "bg-indigo-50 text-indigo-700" };
      case "explain":
        return { text: "Поясни просто (до 3 балів)", cls: "bg-sky-50 text-sky-700" };
      case "case":
        return { text: "Кейс з учнем (до 3 балів)", cls: "bg-emerald-50 text-emerald-700" };
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-600 bg-white rounded-2xl border border-slate-200">
        Завантаження тестування...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 space-y-1">
        <h2 className="text-xl font-bold text-slate-900">Вхідне тестування викладача</h2>
        <p className="text-sm text-slate-600">
          Для кожного обраного предмета: 3 базові тести, 1 задача на логіку, 1 пояснення і 1 кейс з учнем.
          Прохідний мінімум тестової частини — <strong>3 із 4 (75%)</strong>, фінальний мінімум після перевірки команди — <strong>7 із 10 балів</strong>.
        </p>
      </div>

      {selectedSubjects.map((subject) => {
        const subjectQs = grouped[subject] || [];
        if (subjectQs.length === 0) return null;

        return (
          <div key={subject} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
            <h3 className="text-lg font-bold text-blue-700 border-b border-slate-100 pb-3">
              {subject}
            </h3>

            {subjectQs.map((q, idx) => {
              const badge = badgeLabel(q.question_type);
              const isOpen = q.question_type === "explain" || q.question_type === "case";

              return (
                <div key={q.id} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badge.cls}`}>
                      {badge.text}
                    </span>
                  </div>

                  <p className="font-medium text-slate-900">
                    {idx + 1}. {q.question}
                  </p>

                  {!isOpen && q.options ? (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = mcqAnswers[q.id] === optIdx;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`text-left px-4 py-3 rounded-xl border text-sm transition ${
                              selected
                                ? "border-blue-600 bg-blue-50 text-blue-900 font-medium"
                                : "border-slate-200 hover:border-blue-300 text-slate-700 bg-white"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <textarea
                      rows={4}
                      value={openAnswers[q.id] || ""}
                      onChange={(e) =>
                        setOpenAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Напиши свою відповідь (мінімум 15 символів)..."
                      className="w-full rounded-xl border border-slate-200 p-3.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  )}
                </div>
              );
            })}
          </div>
        );
      })}

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <button
        type="button"
        disabled={!allAnswered || submitting}
        onClick={handleSubmit}
        className="w-full py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold transition"
      >
        {submitting ? "Зберігаємо відповіді..." : "Завершити тест і надіслати заявку"}
      </button>
    </div>
  );
}