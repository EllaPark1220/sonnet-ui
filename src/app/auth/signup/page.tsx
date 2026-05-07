"use client";

/**
 * Auth Signup Page (/auth/signup)
 * PII 최소화: Email + Nickname + Password ONLY
 * No payment fields — TS-E2E-010
 */

import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    // Navigate on success (prototype: show message)
    alert("가입이 완료되었습니다. (프로토타입 데모)");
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
          가입하기
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--color-muted)" }}>
          이메일, 닉네임, 비밀번호만 수집합니다.
          <br />
          신용카드 정보는 받지 않습니다.
        </p>

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            data-testid="signup-error"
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
                htmlFor="signup-email"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text)" }}
              >
                이메일 <span aria-label="필수" style={{ color: "var(--color-accent)" }}>*</span>
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="signup-email-input"
                placeholder="name@example.com"
                className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-text)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="signup-nickname"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text)" }}
              >
                닉네임 <span aria-label="필수" style={{ color: "var(--color-accent)" }}>*</span>
              </label>
              <input
                id="signup-nickname"
                type="text"
                autoComplete="nickname"
                required
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                data-testid="signup-nickname-input"
                placeholder="표시될 이름"
                className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-text)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text)" }}
              >
                비밀번호 <span aria-label="필수" style={{ color: "var(--color-accent)" }}>*</span>
              </label>
              <input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="signup-password-input"
                minLength={8}
                className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors"
                style={{
                  backgroundColor: "var(--color-bg)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-text)",
                }}
              />
              <p className="text-xs mt-1" style={{ color: "var(--color-muted)" }}>
                8자 이상
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              data-testid="signup-submit-btn"
              className="w-full py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-200 disabled:opacity-60"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              {loading ? "가입 중..." : "가입하기"}
            </button>
          </div>
        </form>

        {/* No payment fields — explicit notice — TS-E2E-010 */}
        <div
          className="mt-6 p-3 rounded-lg text-xs text-center"
          style={{
            backgroundColor: "var(--color-bg)",
            color: "var(--color-muted)",
            border: "1px solid var(--color-border)",
          }}
          data-testid="no-payment-notice"
        >
          이 서비스는 완전 무료입니다. 신용카드·결제 정보를 수집하지 않습니다.
        </div>

        <p className="text-center text-sm mt-4" style={{ color: "var(--color-muted)" }}>
          이미 계정이 있으신가요?{" "}
          <Link
            href="/auth/login"
            className="font-medium underline"
            style={{ color: "var(--color-accent)" }}
          >
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
