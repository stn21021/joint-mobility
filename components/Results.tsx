const results = [
  "Уйдёт общее напряжение в теле",
  "Почувствуете свой таз лёгким как никогда",
  "Почувствуете силу в мышцах ног и ягодиц",
  "Будете наслаждаться лёгкостью, тонусом и свободой в теле",
  "Вспомните, что поясница не беспокоит уже несколько дней",
];

export default function Results() {
  return (
    <section
      className="w-full px-6 py-16 md:px-16 lg:px-24"
      style={{ background: "var(--color-bg-alt)" }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: "var(--color-ink)" }}>
          Когда и каких результатов можно ожидать от программы?
        </h2>

        <div
          className="inline-block rounded-xl px-5 py-4 mb-10 text-base font-medium"
          style={{ background: "var(--color-accent-light)", color: "var(--color-ink)" }}
        >
          Многие участники чувствуют первые результаты уже после{" "}
          <strong>3 тренировок по 30 минут</strong>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((r, i) => (
            <div
              key={i}
              className="rounded-xl px-5 py-5 flex items-start gap-3"
              style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}
            >
              <span
                className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-white"
                style={{ background: "var(--color-accent)" }}
              >
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink)" }}>
                {r}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
