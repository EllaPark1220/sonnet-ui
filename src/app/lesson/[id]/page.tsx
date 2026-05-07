"use client";

/**
 * Lesson Watch Page (/lesson/[id])
 * FR-LES-003: 영상/글 토글
 * FR-LES-004: 글꼴 크기 토글 (global provider 연동)
 * FR-LES-005: 오답 시 Anchor 스크롤
 * FR-OX-001: OX 퀴즈 RadioGroup Submit (5문제 모두 체크 시 활성화)
 * FR-PROG-001: 이전 학습 위치 5초 복원 배너 (3초 후 자동 해제)
 * FW-PROG-002: 10초 백그라운드 위치 자동 저장 Hook
 * NF-A11Y-002: 자막 기본 ON
 * NF-A11Y-006: 텍스트 모드 100% 레슨
 */

import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, BookOpen, Play, Check } from "lucide-react";

// ─── Mock lesson data ───
interface Question {
  id: string;
  body: string;
  bodyAnchorId: string;
  answer: boolean; // never exposed client-side in production
}

const LESSON = {
  id: 1,
  title: "경제의 크기를 재는 법",
  volume: "1권 1편",
  youtubeId: "dQw4w9WgXcQ", // placeholder
  textContent: [
    { id: "section-1", heading: "GDP란 무엇인가", body: "GDP(국내총생산)는 한 나라 안에서 일정 기간 동안 생산된 모든 재화와 서비스의 시장 가치를 합산한 것입니다. 경제 규모를 나타내는 가장 대표적인 지표로, 분기별·연간으로 발표됩니다." },
    { id: "section-2", heading: "왜 GDP가 중요한가", body: "GDP 증가율은 경제 성장의 속도를 보여줍니다. 성장률이 높으면 일자리와 소득이 늘어나는 경향이 있고, 낮거나 마이너스이면 경기 침체를 의미할 수 있습니다." },
    { id: "section-3", heading: "GDP의 한계", body: "GDP는 생산된 재화와 서비스의 '시장 가치'만 측정합니다. 가사 노동, 자원봉사, 환경 오염 등 시장 밖에서 이루어지는 경제 활동은 반영되지 않습니다." },
    { id: "section-4", heading: "명목 GDP와 실질 GDP", body: "명목 GDP는 현재 물가 기준으로 계산하고, 실질 GDP는 물가 변동을 제거한 수치입니다. 경제 성장을 비교할 때는 실질 GDP를 사용합니다." },
    { id: "section-5", heading: "GDP와 생활 수준", body: "1인당 GDP는 국민 평균 소득의 대리 지표로 사용되지만, 소득 분배의 불평등을 반영하지 못한다는 한계가 있습니다. 지니계수 같은 보완 지표와 함께 살펴봐야 합니다." },
  ],
  questions: [
    { id: "q1", body: "GDP는 한 나라의 국경 내에서 생산된 재화와 서비스의 가치를 측정한다.", bodyAnchorId: "section-1", answer: true },
    { id: "q2", body: "GDP가 높을수록 소득 분배가 반드시 더 평등하다.", bodyAnchorId: "section-5", answer: false },
    { id: "q3", body: "실질 GDP는 물가 변동의 영향을 제거한 수치다.", bodyAnchorId: "section-4", answer: true },
    { id: "q4", body: "가사 노동은 GDP 계산에 포함된다.", bodyAnchorId: "section-3", answer: false },
    { id: "q5", body: "GDP 성장률이 마이너스이면 경기 침체의 징후일 수 있다.", bodyAnchorId: "section-2", answer: true },
  ] as Question[],
};

type ViewMode = "video" | "text";
type QuizAnswer = "O" | "X" | null;

// Production-grade: answers NEVER in DOM
// Mock wrong answers (prototype only simulates)
function checkAnswers(answers: Record<string, QuizAnswer>): string | null {
  // In production: server-side check. Here we simulate first wrong as q2/q4
  const wrongOrder = ["q2", "q4", "q1", "q3", "q5"];
  for (const id of wrongOrder) {
    if (answers[id] !== null) {
      // simulate: q2 correct answer is X, q4 is X
      const correctMap: Record<string, QuizAnswer> = { q1: "O", q2: "X", q3: "O", q4: "X", q5: "O" };
      if (answers[id] !== correctMap[id]) return id;
    }
  }
  return null;
}

// 10-second position save hook — FW-PROG-002
function usePositionSync(lessonId: number, currentTimeSec: () => number) {
  useEffect(() => {
    const interval = setInterval(() => {
      const t = currentTimeSec();
      localStorage.setItem(`lesson-${lessonId}-pos`, String(t));
      // In production: POST /api/progress { lessonId, positionSec: t }
    }, 10000);
    return () => clearInterval(interval);
  }, [lessonId, currentTimeSec]);
}

export default function LessonPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const lesson = LESSON; // In production: fetch by params.id

  const [viewMode, setViewMode] = useState<ViewMode>("video");
  const [resumeBannerVisible, setResumeBannerVisible] = useState(false);
  const [resumeTime, setResumeTime] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, QuizAnswer>>(
    Object.fromEntries(lesson.questions.map((q) => [q.id, null]))
  );
  const [quizResult, setQuizResult] = useState<"correct" | "wrong" | null>(null);
  const [firstWrongId, setFirstWrongId] = useState<string | null>(null);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const currentTimeSec = useRef(0);

  // Restore saved position — FR-PROG-001
  useEffect(() => {
    const saved = parseInt(localStorage.getItem(`lesson-${lesson.id}-pos`) || "0", 10);
    const urlT = parseInt(searchParams.get("t") || "0", 10);
    const target = urlT > 0 ? urlT : saved;
    if (target > 5) {
      setResumeTime(target);
      setResumeBannerVisible(true);
      // Auto-dismiss after 3s
      const timer = setTimeout(() => setResumeBannerVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [lesson.id, searchParams]);

  // 10-sec position sync — FW-PROG-002
  usePositionSync(lesson.id, useCallback(() => currentTimeSec.current, []));

  const allAnswered = Object.values(quizAnswers).every((a) => a !== null);

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const wrongId = checkAnswers(quizAnswers);
    if (!wrongId) {
      setQuizResult("correct");
      setFirstWrongId(null);
    } else {
      setQuizResult("wrong");
      setFirstWrongId(wrongId);
      // Anchor scroll to first wrong question body — FR-LES-005
      const q = lesson.questions.find((q) => q.id === wrongId);
      if (q) {
        const anchor = document.getElementById(q.bodyAnchorId);
        if (anchor) {
          anchor.scrollIntoView({ behavior: "smooth", block: "start" });
          anchor.focus();
        }
      }
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}분 ${s}초`;
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      {/* Back link */}
      <Link
        href="/stamp-map"
        className="inline-flex items-center gap-1 text-sm mb-6 transition-colors"
        style={{ color: "var(--color-muted)" }}
      >
        <ChevronLeft size={14} aria-hidden="true" />
        전체 레슨으로 돌아가기
      </Link>

      {/* Lesson Header */}
      <header className="mb-6">
        <p className="text-xs font-medium mb-1" style={{ color: "var(--color-accent)" }}>
          {lesson.volume}
        </p>
        <h1 className="text-2xl font-bold" style={{ color: "var(--color-text)" }}>
          {lesson.title}
        </h1>
      </header>

      {/* Resume Banner — FR-PROG-001 */}
      {resumeBannerVisible && (
        <div
          role="status"
          aria-live="polite"
          data-testid="resume-banner"
          className="mb-4 px-4 py-3 rounded-xl border flex items-center gap-2 animate-slide-down"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-accent)",
            color: "var(--color-text)",
          }}
        >
          <span aria-hidden="true" style={{ color: "var(--color-accent)" }}>↩</span>
          <span className="text-sm">
            이전 학습 위치 <strong>{formatTime(resumeTime)}</strong>부터 다시 시작합니다.
          </span>
          <button
            onClick={() => setResumeBannerVisible(false)}
            aria-label="이어보기 배너 닫기"
            className="ml-auto text-xs"
            style={{ color: "var(--color-muted)" }}
          >
            닫기
          </button>
        </div>
      )}

      {/* View Mode Toggle — FR-LES-003 */}
      <div
        role="group"
        aria-label="학습 방식 선택"
        className="flex rounded-xl border overflow-hidden mb-6"
        style={{ borderColor: "var(--color-border)" }}
      >
        {(["video", "text"] as ViewMode[]).map((mode) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            aria-pressed={viewMode === mode}
            data-testid={`view-mode-${mode}`}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-colors duration-200"
            style={{
              backgroundColor:
                viewMode === mode ? "var(--color-accent)" : "var(--color-bg)",
              color: viewMode === mode ? "#fff" : "var(--color-muted)",
            }}
          >
            {mode === "video" ? (
              <>
                <Play size={14} aria-hidden="true" />
                영상으로 보기
              </>
            ) : (
              <>
                <BookOpen size={14} aria-hidden="true" />
                글로 읽기
              </>
            )}
          </button>
        ))}
      </div>

      {/* ── VIDEO MODE ── */}
      {viewMode === "video" && (
        <section aria-label="영상 학습 영역">
          <div
            className="relative rounded-xl overflow-hidden border mb-3"
            style={{
              paddingBottom: "56.25%",
              borderColor: "var(--color-border)",
            }}
          >
            <iframe
              ref={playerRef}
              src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?cc_load_policy=1&cc_lang_pref=ko&rel=0&modestbranding=1&autoplay=0`}
              title={`${lesson.title} 영상`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              data-testid="lesson-youtube-iframe"
            />
          </div>
          {/* NF-A11Y-002: Caption default ON notice */}
          <p className="text-xs" style={{ color: "var(--color-muted)" }}>
            자막 기본 켜짐 · YouTube 자막 설정에서 변경 가능
          </p>
        </section>
      )}

      {/* ── TEXT MODE — NF-A11Y-006 ── */}
      {viewMode === "text" && (
        <section aria-label="텍스트 학습 영역">
          <div className="space-y-8">
            {lesson.textContent.map((section) => (
              <article
                key={section.id}
                id={section.id}
                tabIndex={-1}
                className="rounded-xl p-6 border"
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                }}
              >
                <h2
                  className="text-lg font-semibold mb-3"
                  style={{ color: "var(--color-text)" }}
                >
                  {section.heading}
                </h2>
                <p className="text-sm leading-loose" style={{ color: "var(--color-text)" }}>
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ── OX QUIZ — FR-OX-001 ── */}
      <section
        aria-labelledby="quiz-title"
        className="mt-12 rounded-2xl border p-6"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
        data-testid="ox-quiz-section"
      >
        <h2
          id="quiz-title"
          className="text-lg font-semibold mb-1"
          style={{ color: "var(--color-text)" }}
        >
          이해 확인 퀴즈
        </h2>
        <p className="text-xs mb-6" style={{ color: "var(--color-muted)" }}>
          5문항을 모두 풀면 제출할 수 있습니다.
        </p>

        {/* Quiz Result Message */}
        {quizResult === "correct" && (
          <div
            role="status"
            aria-live="polite"
            data-testid="quiz-correct-msg"
            className="mb-4 px-4 py-3 rounded-xl flex items-center gap-2 text-sm"
            style={{
              backgroundColor: "rgba(6,182,212,0.10)",
              color: "var(--color-accent)",
              border: "1px solid var(--color-accent)",
            }}
          >
            <Check size={16} aria-hidden="true" />
            오늘의 이해 확인 완료
          </div>
        )}
        {quizResult === "wrong" && (
          <div
            role="alert"
            aria-live="assertive"
            data-testid="quiz-wrong-msg"
            className="mb-4 px-4 py-3 rounded-xl text-sm"
            style={{
              backgroundColor: "rgba(100,116,139,0.10)",
              color: "var(--color-text)",
              border: "1px solid var(--color-border)",
            }}
          >
            다시 학습한 후 재제출해 주세요.
          </div>
        )}

        <form onSubmit={handleQuizSubmit} noValidate>
          <ol className="space-y-5">
            {lesson.questions.map((q, idx) => (
              <li key={q.id} className="rounded-xl border p-4" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-bg)" }}>
                <fieldset>
                  <legend
                    className="text-sm font-medium mb-3 leading-snug"
                    style={{ color: "var(--color-text)" }}
                  >
                    <span className="text-xs mr-2" style={{ color: "var(--color-muted)" }}>Q{idx + 1}</span>
                    {q.body}
                  </legend>
                  <div role="radiogroup" aria-required="true" className="flex gap-3">
                    {(["O", "X"] as const).map((val) => (
                      <label
                        key={val}
                        className="flex items-center gap-2 cursor-pointer px-5 py-2.5 rounded-lg border-2 transition-all duration-150 text-sm font-bold select-none"
                        style={{
                          borderColor:
                            quizAnswers[q.id] === val
                              ? "var(--color-accent)"
                              : "var(--color-border)",
                          backgroundColor:
                            quizAnswers[q.id] === val
                              ? "var(--color-surface)"
                              : "transparent",
                          color:
                            quizAnswers[q.id] === val
                              ? "var(--color-accent)"
                              : "var(--color-muted)",
                        }}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={val}
                          checked={quizAnswers[q.id] === val}
                          onChange={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: val }))
                          }
                          aria-label={`${idx + 1}번 문제 ${val === "O" ? "O (맞다)" : "X (틀리다)"}`}
                          data-testid={`quiz-${q.id}-${val}`}
                          className="sr-only"
                        />
                        {val}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>

          <button
            type="submit"
            disabled={!allAnswered || quizResult === "correct"}
            data-testid="quiz-submit-btn"
            className="mt-6 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed text-white"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            {quizResult === "correct" ? "이해 확인 완료" : "제출하기"}
          </button>

          {!allAnswered && (
            <p
              className="text-center text-xs mt-2"
              aria-live="polite"
              style={{ color: "var(--color-muted)" }}
            >
              모든 문항에 답해야 제출할 수 있습니다.
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
