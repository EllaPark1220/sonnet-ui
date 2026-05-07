"use client";

/**
 * Admin KPI Dashboard (/admin/dashboard)
 * FR-KPI-009: 8개 KPI 지표 카드
 * - Status: Cyan (달성) / Yellow (근접) / Orange (미달)
 * - 5분 자동 갱신 (레이아웃 이동 없음)
 * - 접근성: 색상 + 텍스트 레이블 병행
 */

import { useEffect, useState } from "react";
import {
  Users,
  BookCheck,
  Target,
  PlaySquare,
  Calendar,
  FileDown,
  Zap,
  ShieldCheck,
} from "lucide-react";

type KpiStatus = "achieved" | "near" | "below";

interface KpiCard {
  id: string;
  label: string;
  value: string;
  unit: string;
  target: string;
  status: KpiStatus;
  icon: React.ElementType;
  description: string;
}

const STATUS_CONFIG: Record<KpiStatus, { label: string; color: string; textColor: string; bg: string }> = {
  achieved: { label: "달성", color: "#06B6D4", textColor: "#0E7490", bg: "rgba(6,182,212,0.10)" },
  near: { label: "근접", color: "#EAB308", textColor: "#854D0E", bg: "rgba(234,179,8,0.10)" },
  below: { label: "미달", color: "#F97316", textColor: "#9A3412", bg: "rgba(249,115,22,0.10)" },
};

const MOCK_KPIS: KpiCard[] = [
  { id: "signups", label: "신규 가입자", value: "1,284", unit: "명", target: "1,000명 (월)", status: "achieved", icon: Users, description: "이번 달 신규 가입자 수" },
  { id: "l4-completion", label: "4레슨 완주율", value: "42", unit: "%", target: "40% 목표", status: "achieved", icon: BookCheck, description: "4편 이상 연속 학습 완료 비율" },
  { id: "ox-accuracy", label: "OX 정답률", value: "68", unit: "%", target: "70% 목표", status: "near", icon: Target, description: "1회 제출 기준 정답 비율" },
  { id: "media-pref", label: "영상 선호율", value: "61", unit: "%", target: "50% 기준", status: "achieved", icon: PlaySquare, description: "영상 vs 텍스트 중 영상 선택 비율" },
  { id: "dau", label: "일간 활성 사용자", value: "312", unit: "명", target: "300명 목표", status: "achieved", icon: Calendar, description: "어제 기준 DAU" },
  { id: "pdf-downloads", label: "PDF 다운로드", value: "87", unit: "건", target: "100건 목표", status: "near", icon: FileDown, description: "교사용 PDF 이번 달 다운로드" },
  { id: "cache-hit", label: "캐시 히트율", value: "78", unit: "%", target: "80% 목표", status: "near", icon: Zap, description: "CDN 캐시 히트율" },
  { id: "a11y-gate", label: "A11Y 게이트", value: "통과", unit: "", target: "Stage 0 필수", status: "achieved", icon: ShieldCheck, description: "axe-core WCAG AA 자동 검증" },
];

export default function AdminDashboardPage() {
  const [kpis, setKpis] = useState<KpiCard[]>(MOCK_KPIS);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [refreshIn, setRefreshIn] = useState(300);

  // 5-minute auto-refresh — no layout shift
  useEffect(() => {
    const countdown = setInterval(() => {
      setRefreshIn((prev) => {
        if (prev <= 1) {
          // Refresh data (mock: slight value variation)
          setKpis((k) =>
            k.map((card) => ({
              ...card,
              // tiny mock fluctuation
            }))
          );
          setLastUpdated(new Date());
          return 300;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--color-text)" }}>
            관리자 대시보드
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--color-muted)" }}>
            마지막 갱신: {formatTime(lastUpdated)} · {Math.floor(refreshIn / 60)}:{String(refreshIn % 60).padStart(2, "0")} 후 자동 갱신
          </p>
        </div>
        <div
          className="px-3 py-1.5 rounded-lg text-xs font-medium border"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
            color: "var(--color-muted)",
          }}
        >
          5분 자동 갱신 (레이아웃 이동 없음)
        </div>
      </div>

      {/* Status Legend */}
      <div className="flex flex-wrap gap-3 mb-8">
        {Object.entries(STATUS_CONFIG).map(([key, { label, color }]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            <span className="text-xs" style={{ color: "var(--color-muted)" }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* KPI Grid */}
      <div
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        aria-label="KPI 지표 목록"
      >
        {kpis.map((kpi) => {
          const statusCfg = STATUS_CONFIG[kpi.status];
          const Icon = kpi.icon;
          return (
            <article
              key={kpi.id}
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: "var(--color-surface)",
                borderColor: "var(--color-border)",
                borderTop: `3px solid ${statusCfg.color}`,
              }}
              data-testid={`kpi-card-${kpi.id}`}
              aria-label={`${kpi.label}: ${kpi.value}${kpi.unit} — 목표 ${kpi.target} — 상태: ${statusCfg.label}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: statusCfg.bg, color: statusCfg.color }}
                >
                  <Icon size={18} aria-hidden="true" />
                </div>
                {/* Status badge — color + text label (A11Y) */}
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: statusCfg.bg,
                    color: statusCfg.textColor,
                  }}
                  aria-label={`상태: ${statusCfg.label}`}
                >
                  {statusCfg.label}
                </span>
              </div>

              <div className="mb-1">
                <span className="text-3xl font-bold" style={{ color: "var(--color-text)" }}>
                  {kpi.value}
                </span>
                {kpi.unit && (
                  <span className="text-sm ml-1" style={{ color: "var(--color-muted)" }}>
                    {kpi.unit}
                  </span>
                )}
              </div>

              <p className="text-sm font-medium mb-1" style={{ color: "var(--color-text)" }}>
                {kpi.label}
              </p>
              <p className="text-xs" style={{ color: "var(--color-muted)" }}>
                목표: {kpi.target}
              </p>
            </article>
          );
        })}
      </div>

      {/* Note */}
      <p className="mt-8 text-xs text-center" style={{ color: "var(--color-muted)" }}>
        결제 관련 지표 없음 · 개인정보 수집 최소화 (이메일, 닉네임만)
      </p>
    </div>
  );
}
