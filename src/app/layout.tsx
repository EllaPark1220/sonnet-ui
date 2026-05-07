import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FontSizeProvider } from "@/components/FontSizeProvider";

export const metadata: Metadata = {
  title: "고요의 경제나루 | 경제 판단력 교과서",
  description:
    "광고 없음, 결제 없음, 게이미피케이션 없음. 경제를 이해하는 가장 차분한 방법. 저시력·스크린리더 완벽 지원.",
  keywords: ["경제", "교과서", "무료", "접근성", "경제 판단력"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head />
      <body>
        {/*
          FOUC Prevention — FR-AUTH-003
          strategy="beforeInteractive" executes before React hydration,
          preventing flash of unstyled (light) content for dark-mode users.
        */}
        <Script
          id="fouc-prevention"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var cm=localStorage.getItem('colorMode')||'SYSTEM';var isDark=cm==='DARK'||(cm==='SYSTEM'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(isDark)document.documentElement.classList.add('dark');var fs=parseInt(localStorage.getItem('fontSize')||'16',10);document.documentElement.style.setProperty('--font-size-base',fs+'px');}catch(e){}})();`,
          }}
        />
        <ThemeProvider>
          <FontSizeProvider>
            {/* Skip Link — A11Y: 본문으로 건너뛰기 */}
            <a href="#main-content" className="skip-link">
              본문으로 건너뛰기
            </a>
            <Header />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </FontSizeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
