/**
 * Global Footer
 * 결제 미수집·광고 없음·CC 라이선스 명시
 */
export function Footer() {
  return (
    <footer
      className="mt-auto border-t"
      style={{ borderColor: "var(--color-border)" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-sm" style={{ color: "var(--color-muted)" }}>
          결제 정보를 받지 않습니다 · 광고 없음
        </p>
        <p className="text-sm mt-1" style={{ color: "var(--color-muted)" }}>
          CC BY-NC-SA 4.0 라이선스로 배포됩니다.
        </p>
        <p className="text-sm mt-1" style={{ color: "var(--color-muted)" }}>
          제작: ELLA PARK
        </p>
      </div>
    </footer>
  );
}
