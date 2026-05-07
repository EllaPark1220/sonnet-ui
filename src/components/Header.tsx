"use client";

/**
 * Global Header
 * - Sticky, skip link target
 * - Logo, Nav (HOME/INDEX/STAMP MAP)
 * - Font-size control (14~28px)
 * - Color mode toggle (Light/Dark/System)
 * - Auth menu
 * WCAG 2.4.3: All interactive controls keyboard accessible
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Monitor, Minus, Plus, Menu, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useFontSize } from "./FontSizeProvider";
import { useState } from "react";

type ColorMode = "LIGHT" | "DARK" | "SYSTEM";

const COLOR_MODE_OPTIONS: { value: ColorMode; label: string; Icon: React.ElementType }[] = [
  { value: "LIGHT", label: "라이트", Icon: Sun },
  { value: "DARK", label: "다크", Icon: Moon },
  { value: "SYSTEM", label: "시스템", Icon: Monitor },
];

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/dictionary", label: "INDEX" },
  { href: "/stamp-map", label: "STAMP MAP" },
];

export function Header() {
  const pathname = usePathname();
  const { colorMode, setColorMode } = useTheme();
  const { fontSize, increase, decrease, canIncrease, canDecrease } = useFontSize();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [colorMenuOpen, setColorMenuOpen] = useState(false);

  const CurrentIcon = COLOR_MODE_OPTIONS.find((o) => o.value === colorMode)?.Icon ?? Monitor;

  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{
        backgroundColor: "var(--color-bg)",
        borderColor: "var(--color-border)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-base tracking-tight"
          style={{ color: "var(--color-accent)" }}
          aria-label="고요의 경제나루 홈으로"
        >
          <span aria-hidden="true" className="text-lg">〽</span>
          <span>고요의 경제나루</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="주 메뉴" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className="px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-200"
                style={{
                  color: isActive ? "var(--color-accent)" : "var(--color-muted)",
                  backgroundColor: isActive ? "var(--color-surface)" : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-1">
          {/* Font Size Controls — NF-A11Y-003 */}
          <div
            role="group"
            aria-label="글꼴 크기 조절"
            className="hidden sm:flex items-center gap-0.5 rounded-md px-1 py-0.5 border"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
          >
            <button
              onClick={decrease}
              disabled={!canDecrease}
              aria-label={`글꼴 크기 줄이기 (현재 ${fontSize}px)`}
              data-testid="font-size-decrease"
              className="w-7 h-7 flex items-center justify-center rounded transition-colors hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ color: "var(--color-text)" }}
            >
              <Minus size={12} aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              aria-label={`현재 글꼴 크기 ${fontSize}픽셀`}
              className="text-xs font-medium w-8 text-center"
              style={{ color: "var(--color-muted)" }}
            >
              {fontSize}
            </span>
            <button
              onClick={increase}
              disabled={!canIncrease}
              aria-label={`글꼴 크기 늘리기 (현재 ${fontSize}px)`}
              data-testid="font-size-increase"
              className="w-7 h-7 flex items-center justify-center rounded transition-colors hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ color: "var(--color-text)" }}
            >
              <Plus size={12} aria-hidden="true" />
            </button>
          </div>

          {/* Color Mode Toggle — FR-AUTH-003 */}
          <div className="relative">
            <button
              onClick={() => setColorMenuOpen(!colorMenuOpen)}
              aria-haspopup="listbox"
              aria-expanded={colorMenuOpen}
              aria-label={`색 모드 변경 (현재: ${COLOR_MODE_OPTIONS.find((o) => o.value === colorMode)?.label})`}
              data-testid="color-mode-toggle"
              className="w-9 h-9 flex items-center justify-center rounded-md transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              style={{ color: "var(--color-accent)" }}
            >
              <CurrentIcon size={18} aria-hidden="true" />
            </button>
            {colorMenuOpen && (
              <div
                role="listbox"
                aria-label="색 모드 선택"
                className="absolute right-0 top-full mt-1 py-1 rounded-lg shadow-lg border min-w-[120px] animate-fade-in"
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                  zIndex: 100,
                }}
              >
                {COLOR_MODE_OPTIONS.map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    role="option"
                    aria-selected={colorMode === value}
                    onClick={() => {
                      setColorMode(value);
                      setColorMenuOpen(false);
                    }}
                    data-testid={`color-mode-${value.toLowerCase()}`}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                    style={{
                      color: colorMode === value ? "var(--color-accent)" : "var(--color-text)",
                      fontWeight: colorMode === value ? "600" : "400",
                    }}
                  >
                    <Icon size={14} aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Auth Link */}
          <Link
            href="/auth/login"
            className="hidden sm:flex items-center text-sm font-medium px-3 py-1.5 rounded-md transition-colors"
            style={{ color: "var(--color-muted)" }}
          >
            로그인
          </Link>
          <Link
            href="/auth/signup"
            className="hidden sm:flex items-center text-sm font-medium px-3 py-1.5 rounded-md border transition-colors"
            style={{
              color: "var(--color-accent)",
              borderColor: "var(--color-accent)",
            }}
          >
            시작하기
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={mobileMenuOpen}
            style={{ color: "var(--color-text)" }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="모바일 메뉴"
          className="md:hidden border-t px-4 py-3 flex flex-col gap-1 animate-slide-down"
          style={{
            backgroundColor: "var(--color-bg)",
            borderColor: "var(--color-border)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md text-sm font-medium"
              style={{ color: "var(--color-text)" }}
            >
              {link.label}
            </Link>
          ))}
          <hr style={{ borderColor: "var(--color-border)" }} className="my-2" />
          <Link href="/auth/login" className="px-3 py-2 text-sm" style={{ color: "var(--color-muted)" }}>
            로그인
          </Link>
          <Link href="/auth/signup" className="px-3 py-2 text-sm font-medium" style={{ color: "var(--color-accent)" }}>
            시작하기
          </Link>
        </nav>
      )}
    </header>
  );
}
