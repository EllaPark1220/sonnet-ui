/**
 * Landing Page (/)
 * GWT: 미인증 방문자가 서비스 성격을 파악하고 START / LOGIN 중 선택
 * - Hero 섹션: "경제를 이해하는 가장 차분한 방법"
 * - 3 Info Cards + 5 이런 분들에게 맞춤 라인
 * - No hooking, no gamification, no payment
 */

import Link from "next/link";
import { BookOpen, Volume2, Map, CheckCircle } from "lucide-react";

const INFO_CARDS = [
  {
    icon: BookOpen,
    title: "125편의 경제 레슨",
    desc: "5권·125편으로 구성된 체계적 커리큘럼. 처음부터, 혹은 원하는 편부터.",
  },
  {
    icon: Volume2,
    title: "글로도 읽고, 영상으로도",
    desc: "YouTube 영상과 텍스트 전문을 동시 제공. 나에게 맞는 방식으로 학습.",
  },
  {
    icon: Map,
    title: "스탬프 맵으로 기록",
    desc: "완료한 레슨을 조용히 기록합니다. 포인트도 순위도 없이.",
  },
];

const TARGET_LINES = [
  "광고와 알림 없이 집중하고 싶은 분",
  "게이미피케이션 없이 조용히 공부하고 싶은 분",
  "저시력·스크린리더 사용자",
  "경제 뉴스의 맥락을 처음부터 이해하고 싶은 분",
  "결제 없이 완전 무료로 이용하고 싶은 분",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        aria-labelledby="hero-title"
      >
        {/* Subtle wave background decoration — no parallax */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(6,182,212,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-4xl mx-auto px-4 pt-24 pb-20 text-center">
          {/* Eyebrow */}
          <p
            className="text-sm font-medium tracking-widest uppercase mb-5 animate-fade-in"
            style={{ color: "var(--color-accent)", letterSpacing: "0.15em" }}
          >
            고요의 경제나루
          </p>

          {/* H1 */}
          <h1
            id="hero-title"
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6 animate-slide-up"
            style={{ color: "var(--color-text)", animationDelay: "50ms" }}
          >
            경제를 이해하는
            <br />
            <span style={{ color: "var(--color-accent)" }}>가장 차분한 방법</span>
          </h1>

          {/* Subtext */}
          <p
            className="text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed animate-slide-up"
            style={{ color: "var(--color-muted)", animationDelay: "100ms" }}
          >
            광고 없음 · 결제 없음 · 게이미피케이션 없음
            <br />
            5권 125편, 완전 무료로 제공됩니다.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up"
            style={{ animationDelay: "150ms" }}
          >
            <Link
              href="/lesson/1"
              data-testid="hero-start-btn"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              첫 레슨을 선택해 시작하세요
            </Link>
            <Link
              href="/auth/login"
              data-testid="hero-login-btn"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold border-2 transition-all duration-200 hover:bg-black/5 dark:hover:bg-white/5"
              style={{
                borderColor: "var(--color-accent)",
                color: "var(--color-accent)",
              }}
            >
              로그인
            </Link>
          </div>
        </div>
      </section>

      {/* Thin wave divider */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden"
        style={{ lineHeight: 0 }}
      >
        <svg
          viewBox="0 0 1200 32"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "32px" }}
        >
          <path
            d="M0,16 C200,32 400,0 600,16 C800,32 1000,0 1200,16 L1200,32 L0,32 Z"
            fill="var(--color-surface)"
            fillOpacity="0.5"
          />
        </svg>
      </div>

      {/* ── Info Cards ── */}
      <section
        aria-labelledby="features-title"
        className="py-16 px-4"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="max-w-4xl mx-auto">
          <h2
            id="features-title"
            className="text-center text-xl font-semibold mb-10"
            style={{ color: "var(--color-muted)" }}
          >
            이 서비스는
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {INFO_CARDS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-xl p-6 border"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderColor: "var(--color-border)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    color: "var(--color-accent)",
                  }}
                >
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="font-semibold mb-2 text-base" style={{ color: "var(--color-text)" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Target Audience ── */}
      <section aria-labelledby="audience-title" className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2
            id="audience-title"
            className="text-xl font-semibold mb-8 text-center"
            style={{ color: "var(--color-text)" }}
          >
            이런 분들에게 맞춤
          </h2>
          <ul className="space-y-3" aria-label="추천 대상 목록">
            {TARGET_LINES.map((line) => (
              <li
                key={line}
                className="flex items-start gap-3 text-sm leading-relaxed"
                style={{ color: "var(--color-text)" }}
              >
                <CheckCircle
                  size={16}
                  aria-hidden="true"
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "var(--color-accent)" }}
                />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Quiet CTA ── */}
      <section className="py-16 px-4 text-center border-t" style={{ borderColor: "var(--color-border)" }}>
        <p className="text-base mb-6" style={{ color: "var(--color-muted)" }}>
          125편 중 어떤 편이든 자유롭게 시작할 수 있습니다.
        </p>
        <Link
          href="/stamp-map"
          className="inline-flex items-center gap-2 text-sm font-medium px-6 py-2.5 rounded-lg transition-all duration-200"
          style={{
            backgroundColor: "var(--color-surface)",
            color: "var(--color-accent)",
            border: "1px solid var(--color-border)",
          }}
        >
          <Map size={16} aria-hidden="true" />
          스탬프 맵으로 전체 보기
        </Link>
      </section>
    </div>
  );
}
