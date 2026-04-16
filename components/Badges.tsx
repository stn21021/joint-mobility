export default function Badges() {
  return (
    <section className="px-6 py-8 md:px-16 lg:px-24 max-w-7xl mx-auto w-full">
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Badge 1 */}
        <div
          className="flex items-center gap-4 rounded-2xl px-6 py-5"
          style={{ background: "var(--color-ink)", color: "#fff" }}
        >
          <span className="text-2xl">📅</span>
          <div>
            <p className="text-lg font-bold">4 недели + 3 бонусных</p>
            <p className="text-sm opacity-70 mt-0.5">
              2 000 ₽ — доступ сразу после оплаты
            </p>
          </div>
        </div>

        {/* Badge 2 */}
        <div
          className="flex items-center gap-4 rounded-2xl px-6 py-5"
          style={{
            background: "var(--color-card)",
            border: "1px solid var(--color-border)",
          }}
        >
          <span className="text-2xl">🎬</span>
          <div>
            <p
              className="text-lg font-bold"
              style={{ color: "var(--color-ink)" }}
            >
              Тренировки в записи
            </p>
            <p className="text-sm mt-0.5" style={{ color: "var(--color-ink-muted)" }}>
              Всего 30 минут в день
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
