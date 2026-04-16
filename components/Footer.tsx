export default function Footer() {
  return (
    <footer
      className="px-6 py-8 md:px-16 lg:px-24 flex flex-col sm:flex-row items-center justify-between gap-4"
      style={{
        background: "var(--color-ink)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <p className="text-white/30 text-sm">
        © 2024 — Домашние тренировки для мобильности
      </p>
      <button
        className="text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-200 hover:opacity-80 cursor-pointer"
        style={{ background: "var(--color-sand)", color: "var(--color-ink)" }}
      >
        Купить курс
      </button>
    </footer>
  );
}
