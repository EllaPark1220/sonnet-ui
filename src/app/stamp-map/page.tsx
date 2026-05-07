"use client";

/**
 * Stamp Map Page (/stamp-map)
 * FR-STAMP-002: 스탬프 맵 시각화 — 게이미피케이션 없음
 * - 125편 모든 에피소드 표시 (5권 × 25편)
 * - SVG 퍼얼(pearl) + 베지어 곡선
 * - 완료: 에메랄드 시안 / 미시작: 모래빛
 * - 모든 카드 클릭 가능 (NO LOCK)
 * - 시각 은유: 해변의 조용한 산책
 */

import { useMemo, useState } from "react";
import Link from "next/link";

// ─── Data generation (125 episodes, 5 volumes) ───
interface Episode {
  id: number;
  volume: number;
  episodeInVolume: number;
  title: string;
  completed: boolean;
}

function generateEpisodes(): Episode[] {
  const volumeTitles = ["경제의 기초", "시장과 가격", "국제 경제", "금융과 투자", "경제 위기와 미래"];
  const episodes: Episode[] = [];
  let id = 1;
  for (let v = 1; v <= 5; v++) {
    for (let e = 1; e <= 25; e++) {
      episodes.push({
        id,
        volume: v,
        episodeInVolume: e,
        title: `${v}권 ${e}편`,
        completed: id <= 3, // mock: first 3 completed
      });
      id++;
    }
  }
  return episodes;
}

const EPISODES = generateEpisodes();
const COMPLETED_COUNT = EPISODES.filter((e) => e.completed).length;

// Colors
const PEARL_COMPLETED = "#06B6D4";
const PEARL_UNSTARTED = "#CBD5E1";
const PEARL_HOVER = "#22D3EE";
const CURVE_COLOR_LIGHT = "#CBD5E1";
const CURVE_COLOR_DARK = "#1E4D6B";

// Layout constants
const COLS = 25;
const ROWS = 5;
const CELL_W = 52;
const CELL_H = 100;
const PEARL_R = 14;
const SVG_W = COLS * CELL_W + 60;
const SVG_H = ROWS * CELL_H + 60;

function getPearlCenter(volumeIdx: number, epIdx: number) {
  // Gentle wave offset per volume for the "beach walk" feel
  const waveOffset = Math.sin((epIdx / 25) * Math.PI) * 12 * (volumeIdx % 2 === 0 ? 1 : -1);
  return {
    cx: 30 + epIdx * CELL_W + CELL_W / 2,
    cy: 40 + volumeIdx * CELL_H + CELL_H / 2 + waveOffset,
  };
}

export default function StampMapPage() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [isDark, setIsDark] = useState(false);

  // Detect dark mode (no-JS already handled by FOUC script)
  useMemo(() => {
    if (typeof window !== "undefined") {
      setIsDark(document.documentElement.classList.contains("dark"));
    }
  }, []);

  const curveColor = isDark ? CURVE_COLOR_DARK : CURVE_COLOR_LIGHT;

  // Build bezier paths between consecutive pearls in same volume
  const volumePaths = useMemo(() => {
    const paths: string[] = [];
    for (let v = 0; v < ROWS; v++) {
      const volEps = EPISODES.filter((e) => e.volume === v + 1);
      for (let i = 0; i < volEps.length - 1; i++) {
        const from = getPearlCenter(v, i);
        const to = getPearlCenter(v, i + 1);
        const mx = (from.cx + to.cx) / 2;
        // Gentle cubic bezier
        const path = `M ${from.cx} ${from.cy} C ${mx} ${from.cy - 8}, ${mx} ${to.cy - 8}, ${to.cx} ${to.cy}`;
        paths.push(path);
      }
    }
    return paths;
  }, []);

  // Inter-volume paths (first pearl of next vol to last of current)
  const interPaths = useMemo(() => {
    const paths: string[] = [];
    for (let v = 0; v < ROWS - 1; v++) {
      const fromPos = getPearlCenter(v, 24); // last of volume v
      const toPos = getPearlCenter(v + 1, 0); // first of volume v+1
      const path = `M ${fromPos.cx} ${fromPos.cy} C ${fromPos.cx + 30} ${fromPos.cy + 30}, ${toPos.cx - 30} ${toPos.cy - 30}, ${toPos.cx} ${toPos.cy}`;
      paths.push(path);
    }
    return paths;
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 pt-10 pb-4">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--color-text)" }}>
          스탬프 맵
        </h1>
        <p className="text-sm mb-1" style={{ color: "var(--color-muted)" }}>
          125편 중 {COMPLETED_COUNT}편 학습 완료
        </p>
        <p className="text-xs" style={{ color: "var(--color-muted)" }}>
          모든 레슨은 처음부터 자유롭게 선택할 수 있습니다.
        </p>
      </div>

      {/* Legend */}
      <div className="max-w-7xl mx-auto px-4 mb-4 flex items-center gap-5">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PEARL_COMPLETED }} aria-hidden="true" />
          <span className="text-xs" style={{ color: "var(--color-muted)" }}>학습 완료</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PEARL_UNSTARTED }} aria-hidden="true" />
          <span className="text-xs" style={{ color: "var(--color-muted)" }}>미시작</span>
        </div>
      </div>

      {/* Volume Labels */}
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
        <div className="flex gap-4 mb-2 min-w-max pl-8">
          {["1권 — 경제의 기초", "2권 — 시장과 가격", "3권 — 국제 경제", "4권 — 금융과 투자", "5권 — 경제 위기와 미래"].map((label, i) => (
            <div
              key={i}
              className="text-xs font-medium px-3 py-1 rounded-full"
              style={{
                backgroundColor: "var(--color-surface)",
                color: "var(--color-accent)",
                border: "1px solid var(--color-border)",
              }}
            >
              {label}
            </div>
          ))}
        </div>

        {/* SVG Stamp Map */}
        <div className="overflow-x-auto pb-4 rounded-2xl border" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
          <svg
            width={SVG_W}
            height={SVG_H}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            role="img"
            aria-label={`스탬프 맵: 5권 125편. 현재 ${COMPLETED_COUNT}편 완료.`}
            style={{ display: "block", minWidth: SVG_W }}
          >
            <defs>
              <filter id="pearl-glow">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Background subtle horizontal lines (beach horizon) */}
            {Array.from({ length: ROWS }).map((_, v) => (
              <line
                key={`horizon-${v}`}
                x1={20}
                y1={40 + v * CELL_H + CELL_H / 2}
                x2={SVG_W - 20}
                y2={40 + v * CELL_H + CELL_H / 2}
                stroke={curveColor}
                strokeWidth={0.5}
                strokeDasharray="4 8"
                opacity={0.4}
              />
            ))}

            {/* Bezier curves within volumes */}
            {volumePaths.map((d, i) => (
              <path
                key={`vol-path-${i}`}
                d={d}
                fill="none"
                stroke={curveColor}
                strokeWidth={1.5}
                opacity={0.6}
              />
            ))}

            {/* Inter-volume connector paths */}
            {interPaths.map((d, i) => (
              <path
                key={`inter-path-${i}`}
                d={d}
                fill="none"
                stroke={curveColor}
                strokeWidth={1}
                strokeDasharray="3 5"
                opacity={0.4}
              />
            ))}

            {/* Pearl nodes */}
            {EPISODES.map((ep) => {
              const vIdx = ep.volume - 1;
              const eIdx = ep.episodeInVolume - 1;
              const { cx, cy } = getPearlCenter(vIdx, eIdx);
              const isHovered = hoveredId === ep.id;
              const fillColor = ep.completed ? PEARL_COMPLETED : PEARL_UNSTARTED;
              const r = isHovered ? PEARL_R + 3 : PEARL_R;

              return (
                <g key={ep.id}>
                  <Link href={`/lesson/${ep.id}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill={isHovered ? PEARL_HOVER : fillColor}
                      stroke={ep.completed ? PEARL_COMPLETED : "transparent"}
                      strokeWidth={ep.completed ? 2 : 0}
                      filter={ep.completed ? "url(#pearl-glow)" : undefined}
                      style={{ transition: "r 0.15s ease, fill 0.15s ease", cursor: "pointer" }}
                      onMouseEnter={() => setHoveredId(ep.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(ep.id)}
                      onBlur={() => setHoveredId(null)}
                      tabIndex={0}
                      role="button"
                      aria-label={`${ep.title}${ep.completed ? " — 학습 완료" : " — 시작하기"}`}
                      data-testid={`stamp-ep-${ep.id}`}
                    />
                    {/* Episode number label */}
                    <text
                      x={cx}
                      y={cy + 0.5}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={ep.episodeInVolume >= 10 ? "7" : "8"}
                      fontWeight="600"
                      fill={ep.completed ? "#fff" : "#64748B"}
                      style={{ pointerEvents: "none", fontFamily: "Pretendard, sans-serif" }}
                      aria-hidden="true"
                    >
                      {ep.episodeInVolume}
                    </text>
                  </Link>

                  {/* Hover tooltip */}
                  {isHovered && (
                    <g>
                      <rect
                        x={cx - 32}
                        y={cy - r - 28}
                        width={64}
                        height={22}
                        rx={6}
                        fill={PEARL_COMPLETED}
                        opacity={0.92}
                      />
                      <text
                        x={cx}
                        y={cy - r - 16}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="9"
                        fill="#fff"
                        style={{ pointerEvents: "none", fontFamily: "Pretendard, sans-serif" }}
                        aria-hidden="true"
                      >
                        {ep.title}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Bottom summary */}
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <p className="text-sm" style={{ color: "var(--color-muted)" }}>
          순서 없이, 자유롭게. 원하는 편을 선택해 시작하세요.
        </p>
      </div>
    </div>
  );
}
