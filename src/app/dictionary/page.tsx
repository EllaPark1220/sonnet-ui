"use client";

/**
 * Term Index Page (/dictionary)
 * FR-DICT-001: 경제 용어 색인 페이지
 * - 가나다순 정렬 + 검색 필터
 * - 용어 클릭 → Speech Bubble (Tooltip/Popover) 표시
 * - 버블 내용: 에피소드명, 영상 위치, "영상 보러가기" 링크
 * - 100% 키보드 navigable
 */

import { useState, useRef } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

interface Term {
  id: string;
  term: string;
  episode: string;
  episodeId: number;
  timestamp: string;
  timestampSec: number;
  description: string;
}

// Mock data — 125편 기반 샘플
const TERMS: Term[] = [
  { id: "gdp", term: "GDP (국내총생산)", episode: "1권 1편 — 경제의 크기를 재는 법", episodeId: 1, timestamp: "2분 15초", timestampSec: 135, description: "한 나라 안에서 일정 기간 생산된 모든 재화와 서비스의 시장 가치 합계." },
  { id: "inflation", term: "인플레이션", episode: "1권 3편 — 물가가 오르는 이유", episodeId: 3, timestamp: "0분 45초", timestampSec: 45, description: "전반적인 물가 수준이 지속적으로 상승하는 현상." },
  { id: "interest-rate", term: "기준금리", episode: "1권 5편 — 한국은행이 금리를 결정하는 방법", episodeId: 5, timestamp: "3분 20초", timestampSec: 200, description: "중앙은행이 금융기관 간 단기 자금거래에 적용하는 기준이 되는 금리." },
  { id: "opportunity-cost", term: "기회비용", episode: "1권 2편 — 선택의 경제학", episodeId: 2, timestamp: "1분 10초", timestampSec: 70, description: "어떤 선택을 함으로써 포기해야 하는 최선의 대안에서 얻을 수 있는 가치." },
  { id: "supply-demand", term: "수요와 공급", episode: "1권 4편 — 시장이 작동하는 원리", episodeId: 4, timestamp: "0분 30초", timestampSec: 30, description: "시장에서 재화와 서비스의 가격과 수량을 결정하는 핵심 메커니즘." },
  { id: "elasticity", term: "탄력성", episode: "2권 1편 — 가격 변화에 소비자는 어떻게 반응하는가", episodeId: 26, timestamp: "4분 00초", timestampSec: 240, description: "어떤 변수의 변화에 대해 다른 변수가 얼마나 민감하게 반응하는지 나타내는 척도." },
  { id: "fiscal-policy", term: "재정정책", episode: "2권 5편 — 정부가 경제를 조율하는 방법", episodeId: 30, timestamp: "1분 45초", timestampSec: 105, description: "정부가 세금과 지출을 통해 경제 활동에 영향을 미치는 정책." },
  { id: "monetary-policy", term: "통화정책", episode: "2권 6편 — 중앙은행의 역할", episodeId: 31, timestamp: "2분 00초", timestampSec: 120, description: "중앙은행이 통화량과 금리를 조절하여 물가 안정과 경제 성장을 추구하는 정책." },
  { id: "trade-deficit", term: "무역적자", episode: "3권 2편 — 나라 간 거래의 불균형", episodeId: 52, timestamp: "0분 55초", timestampSec: 55, description: "수입액이 수출액보다 큰 상태로, 외화 유출이 유입보다 많은 상황." },
  { id: "exchange-rate", term: "환율", episode: "3권 1편 — 돈의 가치를 비교하는 법", episodeId: 51, timestamp: "1분 30초", timestampSec: 90, description: "한 나라의 통화를 다른 나라의 통화로 교환할 때 적용되는 비율." },
  { id: "stocks", term: "주식", episode: "4권 1편 — 기업의 소유권을 나누는 방법", episodeId: 76, timestamp: "0분 20초", timestampSec: 20, description: "기업의 소유권을 잘게 나눈 증서로, 주주는 이익 배당과 의결권을 가진다." },
  { id: "bond", term: "채권", episode: "4권 3편 — 빌린 돈의 약속", episodeId: 78, timestamp: "2분 40초", timestampSec: 160, description: "정부나 기업이 자금 조달을 위해 발행하는 차용 증서로, 이자와 원금을 약속한다." },
  { id: "recession", term: "경기침체", episode: "5권 1편 — 경기 사이클 이해하기", episodeId: 101, timestamp: "1분 05초", timestampSec: 65, description: "경제 활동이 2분기 이상 연속으로 감소하는 상태." },
  { id: "financial-crisis", term: "금융위기", episode: "5권 5편 — 2008년 무슨 일이 있었나", episodeId: 105, timestamp: "0분 00초", timestampSec: 0, description: "금융 시스템의 붕괴로 경제 전반에 심각한 충격을 주는 사태." },
  { id: "inequality", term: "소득 불평등", episode: "5권 10편 — 지니계수로 보는 격차", episodeId: 110, timestamp: "3분 15초", timestampSec: 195, description: "사회 구성원들 사이의 소득 분포가 불균등한 정도." },
];

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [activeTerm, setActiveTerm] = useState<string | null>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  const filtered = TERMS.filter(
    (t) =>
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.description.includes(query)
  ).sort((a, b) => a.term.localeCompare(b.term, "ko"));

  const activeDef = TERMS.find((t) => t.id === activeTerm);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Title */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--color-text)" }}>
          경제 용어 색인
        </h1>
        <p className="text-sm" style={{ color: "var(--color-muted)" }}>
          레슨에서 다루는 경제 용어를 가나다순으로 모았습니다. 용어를 클릭하면 관련 레슨을 찾아볼 수 있습니다.
        </p>
      </header>

      {/* Search */}
      <div
        className="relative mb-8"
        role="search"
        aria-label="경제 용어 검색"
      >
        <Search
          size={16}
          aria-hidden="true"
          className="absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: "var(--color-muted)" }}
        />
        <input
          id="dict-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="용어 검색..."
          aria-label="경제 용어 검색"
          data-testid="dict-search-input"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-colors"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
            color: "var(--color-text)",
          }}
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            aria-label="검색어 지우기"
            className="absolute right-3 top-1/2 -translate-y-1/2"
            style={{ color: "var(--color-muted)" }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Count */}
      <p className="text-xs mb-4" style={{ color: "var(--color-muted)" }} aria-live="polite">
        {filtered.length}개 용어
      </p>

      {/* Term List */}
      <ul className="space-y-1" aria-label="경제 용어 목록">
        {filtered.map((term) => (
          <li key={term.id} className="relative">
            <button
              id={`term-btn-${term.id}`}
              onClick={() =>
                setActiveTerm(activeTerm === term.id ? null : term.id)
              }
              aria-expanded={activeTerm === term.id}
              aria-controls={`term-bubble-${term.id}`}
              data-testid={`term-${term.id}`}
              className="w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 flex items-start justify-between gap-3 group"
              style={{
                backgroundColor:
                  activeTerm === term.id
                    ? "var(--color-surface)"
                    : "var(--color-bg)",
                borderColor:
                  activeTerm === term.id
                    ? "var(--color-accent)"
                    : "var(--color-border)",
              }}
            >
              <span className="font-medium text-sm" style={{ color: "var(--color-text)" }}>
                {term.term}
              </span>
              <span
                className="text-xs flex-shrink-0 mt-0.5 transition-transform duration-200"
                style={{
                  color: "var(--color-muted)",
                  transform: activeTerm === term.id ? "rotate(180deg)" : "rotate(0)",
                }}
                aria-hidden="true"
              >
                ▾
              </span>
            </button>

            {/* Speech Bubble */}
            {activeTerm === term.id && activeDef && (
              <div
                id={`term-bubble-${term.id}`}
                ref={bubbleRef}
                role="region"
                aria-label={`${term.term} 상세 정보`}
                data-testid={`term-bubble-${term.id}`}
                className="mt-1 ml-4 mr-2 p-4 rounded-xl border-l-2 animate-slide-up"
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderLeftColor: "var(--color-accent)",
                  borderTop: "1px solid var(--color-border)",
                  borderRight: "1px solid var(--color-border)",
                  borderBottom: "1px solid var(--color-border)",
                }}
              >
                <p className="text-sm mb-3 leading-relaxed" style={{ color: "var(--color-text)" }}>
                  {activeDef.description}
                </p>
                <div className="text-xs space-y-1" style={{ color: "var(--color-muted)" }}>
                  <p>
                    <span className="font-medium" style={{ color: "var(--color-accent)" }}>레슨:</span>{" "}
                    {activeDef.episode}
                  </p>
                  <p>
                    <span className="font-medium" style={{ color: "var(--color-accent)" }}>위치:</span>{" "}
                    {activeDef.timestamp}
                  </p>
                </div>
                <Link
                  href={`/lesson/${activeDef.episodeId}?t=${activeDef.timestampSec}`}
                  data-testid={`term-watch-link-${term.id}`}
                  className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  style={{
                    backgroundColor: "var(--color-accent)",
                    color: "#fff",
                  }}
                >
                  영상 보러가기 →
                </Link>
              </div>
            )}
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="text-center py-12 text-sm" style={{ color: "var(--color-muted)" }}>
          검색 결과가 없습니다.
        </p>
      )}
    </div>
  );
}
