const results = [
  "Уйдёт общее напряжение в теле",
  "Почувствуете свой таз лёгким как никогда",
  "Почувствуете силу в мышцах ног и ягодиц",
  "Будете наслаждаться лёгкостью, тонусом и свободой в теле",
  "Вспомните, что поясница не беспокоит уже несколько дней",
];

export default function Results() {
  return (
    <section className="px-6 py-20 md:px-16 lg:px-24 max-w-7xl mx-auto w-full">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        {/* Left */}
        <div>
          <span
            className="text-sm font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--color-sand)" }}
          >
            Результаты
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-3 mb-4"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
          >
            Когда и каких результатов{" "}
            <span style={{ color: "var(--color-sand)" }}>ожидать?</span>
          </h2>
          <div
            className="rounded-2xl px-6 py-5 mb-8"
            style={{ background: "var(--color-sand-light)" }}
          >
            <p className="text-base font-medium" style={{ color: "var(--color-ink)" }}>
              Многие участники чувствуют первые результаты{" "}
              <strong>уже после 3 тренировок по 30 минут</strong>
            </p>
          </div>
          <ul className="flex flex-col gap-4">
            {results.map((r, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-1 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "var(--color-sand)" }}
                >
                  ✓
                </span>
                <span className="text-base leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                  {r}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: decorative */}
        <div
          className="rounded-3xl p-8 flex flex-col justify-between"
          style={{
            background: "var(--color-ink)",
            minHeight: "420px",
          }}
        >
          <div>
            <p
              className="text-5xl md:text-7xl font-bold leading-none mb-2"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-sand)" }}
            >
              3
            </p>
            <p className="text-white text-xl font-semibold">тренировки</p>
            <p className="text-white/60 text-base mt-1">до первых изменений</p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: "rgba(255,255,255,0.07)" }}>
              <span className="text-white/60 text-sm">Формат</span>
              <span className="text-white text-sm font-medium ml-auto">Видеозапись</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: "rgba(255,255,255,0.07)" }}>
              <span className="text-white/60 text-sm">Оборудование</span>
              <span className="text-white text-sm font-medium ml-auto">Не нужно</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: "rgba(255,255,255,0.07)" }}>
              <span className="text-white/60 text-sm">Место</span>
              <span className="text-white text-sm font-medium ml-auto">Дома</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
