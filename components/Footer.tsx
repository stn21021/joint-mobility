export default function Footer() {
  return (
    <footer
      className="w-full px-6 py-8 md:px-16 lg:px-24"
      style={{ borderTop: "1px solid var(--color-border)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm" style={{ color: "var(--color-ink-light)" }}>
          © 2024 — Тренировки для здоровья суставов и мобильности
        </p>
        <button
          className="px-6 py-3 rounded-full font-semibold text-white text-sm transition-all hover:opacity-90 cursor-pointer"
          style={{ background: "var(--color-accent)" }}
        >
          Купить курс — 2 000 ₽
        </button>
      </div>
    </footer>
  );
}
