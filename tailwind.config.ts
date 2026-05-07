import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pretendard: ["Pretendard", "system-ui", "sans-serif"],
      },
      colors: {
        // === Clear Beach Design Tokens ===
        // Light Mode: 한낮의 맑은 해변
        beach: {
          bg: "#FAFAFA",          // 하얀 모래사장 오프화이트
          surface: "#ECFEFF",     // 찰랑이는 민트블루 카드
          accent: "#06B6D4",      // 투명한 에메랄드 바다색
          "accent-soft": "#0891B2", // 액센트 hover
          text: "#0F172A",        // 젖은 모래 다크 네이비
          muted: "#475569",       // 보조 텍스트
          border: "#CBD5E1",      // 경계선
          pearl: "#E2F0F1",       // 완료된 퍼어 - 에메랄드 연한
          sand: "#F1F5F9",        // 미완료 모래빛
        },
        // Dark Mode: 달빛 비치는 밤바다
        moon: {
          bg: "#082F49",          // 딥 네이비 밤바다
          surface: "#0C3A58",     // 카드 표면
          "surface-2": "#0F4A70", // 2단 깊이
          accent: "#22D3EE",      // 달빛 윤슬 시안
          "accent-soft": "#67E8F9", // 액센트 hover
          text: "#F8FAFC",        // 맑고 깨끗한 화이트
          muted: "#94A3B8",       // 보조 텍스트
          border: "#1E4D6B",      // 경계선
        },
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.25s ease-out",
        "slide-up": "slideUp 0.25s ease-out",
        "slide-down": "slideDown 0.25s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      transitionDuration: {
        "250": "250ms",
      },
      boxShadow: {
        "beach-card": "0 1px 3px rgba(6, 182, 212, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04)",
        "beach-focus": "0 0 0 3px rgba(6, 182, 212, 0.35)",
        "moon-card": "0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)",
        "moon-focus": "0 0 0 3px rgba(34, 211, 238, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
