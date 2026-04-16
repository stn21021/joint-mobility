"use client";

const steps = [
  {
    num: "01",
    title: "Видео-инструкция",
    desc: "Разбор техники движений перед тренировкой",
  },
  {
    num: "02",
    title: "GIF с последовательностью",
    desc: "Текстовая инструкция + анимированные упражнения",
  },
  {
    num: "03",
    title: "Тренировка",
    desc: "Посмотрели технику, посмотрели GIF — начали",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="px-6 py-20 md:px-16 lg:px-24 max-w-7xl mx-auto w-full"
    >
      {/* Section header */}
      <div className="flex flex-col gap-3 mb-14">
        <span
          className="text-sm font-medium uppercase tracking-[0.2em]"
          style={{ color: "var(--color-sand)" }}
        >
          Формат
        </span>
        <h2
          className="text-3xl md:text-4xl font-bold"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
        >
          Как проходят тренировки?
        </h2>
        <p className="text-base md:text-lg max-w-xl" style={{ color: "var(--color-ink-muted)" }}>
          Каждую неделю — 3 тренировки по 30 минут. Дома, без оборудования.
        </p>
      </div>

      {/* Steps */}
      <div className="grid md:grid-cols-3 gap-6 mb-14">
        {steps.map((step) => (
          <div
            key={step.num}
            className="rounded-2xl p-6 flex flex-col gap-4"
            style={{
              background: "var(--color-card)",
              border: "1px solid var(--color-border)",
            }}
          >
            <span
              className="text-4xl font-bold"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-sand)" }}
            >
              {step.num}
            </span>
            <div>
              <p className="font-semibold text-base mb-1" style={{ color: "var(--color-ink)" }}>
                {step.title}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* GIF preview cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* GIF placeholder 1 */}
        <div
          className="rounded-2xl overflow-hidden aspect-video flex items-center justify-center relative"
          style={{ background: "var(--color-sand-light)" }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: "var(--color-sand)" }}
            >
              <span className="text-white text-xl">▶</span>
            </div>
            <p className="text-sm font-medium" style={{ color: "var(--color-ink-muted)" }}>
              Пример упражнения
            </p>
          </div>
          {/* Badge overlay */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: "var(--color-ink)", color: "#fff" }}
            >
              1/4 ПАРА
            </span>
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: "var(--color-sand)", color: "#fff" }}
            >
              УПРАЖНЕНИЕ 2/2
            </span>
          </div>
        </div>

        {/* GIF placeholder 2 */}
        <div
          className="rounded-2xl overflow-hidden aspect-video flex items-end p-5"
          style={{ background: "var(--color-ink)" }}
        >
          <div
            className="w-full rounded-xl px-4 py-3"
            style={{ background: "rgba(255,255,255,0.1)" }}
          >
            <p className="text-white text-sm font-semibold tracking-wide uppercase">
              Сохраняй давление пятки в пол и не сгибайся в спине
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
