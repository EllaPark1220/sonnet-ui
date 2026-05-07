"use client";

/**
 * Teacher Kit PDF Preview (/teacher/kit/[id])
 * FW-PDF-002: A4 PDF 템플릿 미리보기 + QR 코드
 * - 항상 라이트 모드 (인쇄 호환, 잉크 절약)
 * - 그레이스케일 텍스트, QR 코드, CC 라이선스
 * - PDF 다운로드 버튼
 */

import { useParams } from "next/navigation";
import { Download, Printer } from "lucide-react";

export default function TeacherKitPage() {
  const params = useParams();
  const lessonId = params.id || "1";

  const handleDownload = () => {
    alert(`PDF 다운로드 시작 (레슨 ${lessonId}) — 프로토타입 데모`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--color-text)" }}>
          교사용 자료
        </h1>
        <p className="text-sm" style={{ color: "var(--color-muted)" }}>
          레슨 {lessonId} — A4 인쇄용 PDF 미리보기
        </p>
      </header>

      {/* Controls */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={handleDownload}
          data-testid="pdf-download-btn"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm text-white transition-all hover:opacity-90"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          <Download size={16} aria-hidden="true" />
          PDF 다운로드
        </button>
        <button
          onClick={() => window.print()}
          data-testid="pdf-print-btn"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm border transition-all hover:bg-black/5"
          style={{
            borderColor: "var(--color-border)",
            color: "var(--color-muted)",
            backgroundColor: "var(--color-bg)",
          }}
        >
          <Printer size={16} aria-hidden="true" />
          인쇄
        </button>
      </div>

      {/* A4 PDF Preview — ALWAYS LIGHT MODE */}
      <div
        className="rounded-2xl border overflow-hidden shadow-sm"
        style={{ borderColor: "var(--color-border)" }}
        data-testid="pdf-preview-pane"
      >
        {/* Preview label bar */}
        <div
          className="px-4 py-2 text-xs border-b flex items-center justify-between"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
            color: "var(--color-muted)",
          }}
        >
          <span>A4 미리보기</span>
          <span>인쇄 시 항상 라이트 모드 적용</span>
        </div>

        {/* PDF Content — FORCED LIGHT (no dark: classes) */}
        <div
          className="p-8 sm:p-12"
          style={{
            /* Always white regardless of system dark mode */
            backgroundColor: "#ffffff",
            color: "#1a1a1a",
            fontFamily: "Pretendard Variable, Pretendard, sans-serif",
            minHeight: "600px",
          }}
        >
          {/* PDF Header */}
          <div style={{ borderBottom: "2px solid #1a1a1a", paddingBottom: "16px", marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontSize: "10px", color: "#666", marginBottom: "4px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  고요의 경제나루 | 교사용 자료
                </p>
                <h2 style={{ fontSize: "22px", fontWeight: "700", color: "#1a1a1a", margin: 0 }}>
                  경제의 크기를 재는 법
                </h2>
                <p style={{ fontSize: "11px", color: "#555", marginTop: "4px" }}>
                  1권 1편 | 레슨 {lessonId}
                </p>
              </div>
              {/* QR Code — SVG placeholder */}
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  border: "1px solid #ccc",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "4px",
                }}
              >
                <svg
                  viewBox="0 0 100 100"
                  style={{ width: "56px", height: "56px" }}
                  aria-label="QR 코드"
                >
                  {/* QR placeholder — deterministic pattern */}
                  {/* Corner squares */}
                  <rect x={0} y={0} width={28} height={28} fill="none" stroke="#1a1a1a" strokeWidth={4} />
                  <rect x={8} y={8} width={12} height={12} fill="#1a1a1a" />
                  <rect x={72} y={0} width={28} height={28} fill="none" stroke="#1a1a1a" strokeWidth={4} />
                  <rect x={80} y={8} width={12} height={12} fill="#1a1a1a" />
                  <rect x={0} y={72} width={28} height={28} fill="none" stroke="#1a1a1a" strokeWidth={4} />
                  <rect x={8} y={80} width={12} height={12} fill="#1a1a1a" />
                  {/* Data modules */}
                  {[[40,0],[56,0],[40,16],[56,16],[40,32],[48,40],[56,40],[40,48],[48,56],[56,48],[64,48],[72,32],[80,40],[88,56],[64,64],[72,64],[80,64],[88,64],[40,64],[48,64],[56,72],[40,80],[48,80],[56,80],[64,80],[72,80],[88,80],[40,96],[56,96],[72,96],[88,96]].map(([x,y],i) => (
                    <rect key={i} x={x} y={y} width={10} height={10} fill="#1a1a1a" rx={1} />
                  ))}
                </svg>
                <span style={{ fontSize: "7px", color: "#666", marginTop: "2px" }}>레슨 바로가기</span>
              </div>
            </div>
          </div>

          {/* Learning Objectives */}
          <section style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "12px", fontWeight: "700", color: "#1a1a1a", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              학습 목표
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {["GDP의 정의와 측정 방법을 설명할 수 있다.", "명목 GDP와 실질 GDP의 차이를 구분할 수 있다.", "GDP의 한계점과 보완 지표를 이해한다."].map((obj, i) => (
                <li key={i} style={{ fontSize: "11px", color: "#333", display: "flex", gap: "8px" }}>
                  <span style={{ color: "#666" }}>{i+1}.</span>
                  {obj}
                </li>
              ))}
            </ul>
          </section>

          {/* Key Terms */}
          <section style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "12px", fontWeight: "700", color: "#1a1a1a", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              핵심 용어
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {[
                { term: "GDP", def: "국내총생산 — 국경 내 생산 가치 합계" },
                { term: "실질 GDP", def: "물가 변동 제거 후 경제 성장 지표" },
                { term: "명목 GDP", def: "현재 물가 기준 GDP" },
                { term: "1인당 GDP", def: "GDP ÷ 인구 — 평균 소득 대리 지표" },
              ].map(({ term, def }) => (
                <div key={term} style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "8px" }}>
                  <p style={{ fontSize: "11px", fontWeight: "700", color: "#1a1a1a", margin: "0 0 2px" }}>{term}</p>
                  <p style={{ fontSize: "10px", color: "#555", margin: 0 }}>{def}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Discussion Questions */}
          <section style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "12px", fontWeight: "700", color: "#1a1a1a", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              토론 질문
            </h3>
            <ol style={{ paddingLeft: "16px", margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {["GDP가 높은 나라가 반드시 살기 좋은 나라라고 할 수 있을까요?", "가사 노동이 GDP에 포함된다면 어떤 변화가 생길까요?"].map((q, i) => (
                <li key={i} style={{ fontSize: "11px", color: "#333" }}>{q}</li>
              ))}
            </ol>
          </section>

          {/* CC License Footer */}
          <div style={{ borderTop: "1px solid #ddd", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ fontSize: "9px", color: "#888", margin: 0 }}>CC BY-NC-SA 4.0 라이선스로 배포됩니다.</p>
              <p style={{ fontSize: "9px", color: "#888", margin: "2px 0 0" }}>제작: ELLA PARK | 고요의 경제나루</p>
              <p style={{ fontSize: "9px", color: "#888", margin: "2px 0 0" }}>결제 정보를 받지 않습니다 · 광고 없음</p>
            </div>
            <div style={{ fontSize: "9px", color: "#aaa" }}>
              {new Date().toLocaleDateString("ko-KR")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
