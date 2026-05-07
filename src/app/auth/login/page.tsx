"use client";

/**
 * Auth Login Page (/auth/login)
 * FR-AUTH-003: 색 모드 지원 (상속)
 * - PII 최소화: Email + Password
 * - 에러 메시지 통합 (이메일 또는 비밀번호 분리 금지)
 * - Google 로그인
 * - 100% 키보드 네비게이션
 */

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Simulate auth — prototype only
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setError("이메일 또는 비밀번호가 올바르지 않습니다.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div
        className="w-full max-w-sm rounded-2xl border p-8"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <h1
          className="text-2xl font-bold mb-1"
          style={{ color: "var(--color-text)" }}
        >
          로그인
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--color-muted)" }}>
          결제 정보를 입력하지 않아도 됩니다.
        </p>

        {/* Combined error — WCAG SC 3.3.1 */}
        {error && (
          <div
            role="alert"
            aria-live="assertive"
            data-testid="login-error"
            className="mb-4 px-4 py-3 rounded-lg text-sm border"
            style={{
              backgroundColor: "rgba(239,68,68,0.08)",
              borderColor: "rgba(239,68,68,0.25)",
              color: "#DC2626",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text)" }}
              >
                이메일
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="login-email-input"
                placeholder="name@example.com"
                className="w-full px-3 py-2.5 rounded-lg border text-sm transition-colors outline-none"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-text)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text)" }}
              >
                비밀번호
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="login-password-input"
                className="w-full px-3 py-2.5 rounded-lg border text-sm transition-colors outline-none"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-text)",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              data-testid="login-submit-btn"
              className="w-full py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-200 disabled:opacity-60"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              {loading ? "로그인 중..." : "로그인"}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <hr className="flex-1" style={{ borderColor: "var(--color-border)" }} />
              <span className="text-xs" style={{ color: "var(--color-muted)" }}>또는</span>
              <hr className="flex-1" style={{ borderColor: "var(--color-border)" }} />
            </div>

            {/* Google Login */}
            <button
              type="button"
              data-testid="google-login-btn"
              className="w-full py-2.5 rounded-lg font-medium text-sm border flex items-center justify-center gap-2 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-text)",
                backgroundColor: "var(--color-bg)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google로 로그인
            </button>
          </div>
        </form>

        <p className="text-center text-sm mt-6" style={{ color: "var(--color-muted)" }}>
          계정이 없으신가요?{" "}
          <Link
            href="/auth/signup"
            className="font-medium underline"
            style={{ color: "var(--color-accent)" }}
          >
            가입하기
          </Link>
        </p>
      </div>
    </div>
  );
}
