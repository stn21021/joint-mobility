"use client";

// Variant B: Split — left cream text, right full dark panel with photo placeholder
export default function HeroV2() {
  return (
    <section className="min-h-screen grid lg:grid-cols-2">
      {/* Left: cream */}
      <div
        className="flex flex-col justify-center px-10 py-20 lg:px-16"
        style={{ background: "var(--color-cream)" }}
      >
        <span
          className="text-xs font-semibold uppercase tracking-[0.25em] mb-6"
          style={{ color: "var(--color-sand)" }}
        >
          Онлайн-курс · 4 недели
        </span>

        <h1
          className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] mb-8"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
        >
          Домашние<br />
          тренировки<br />
          <em style={{ color: "var(--color-sand)", fontStyle: "italic" }}>для суставов</em><br />
          и мобильности
        </h1>

        <p className="text-base leading-relaxed mb-10 max-w-sm" style={{ color: "var(--color-ink-muted)" }}>
          Дискомфорт, скованность, зажимы, боль <strong style={{ color: "var(--color-ink)" }}>уйдут за 12 тренировок</strong> — базовых 30-минутных тренировок на мобильность
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            className="px-8 py-4 text-base font-semibold rounded-full cursor-pointer transition-all hover:opacity-90"
            style={{ background: "var(--color-ink)", color: "#fff" }}
          >
            Купить за 2 000 ₽
          </button>
          <button
            className="px-8 py-4 text-base font-medium rounded-full border cursor-pointer transition-all"
            style={{ borderColor: "var(--color-border)", color: "var(--color-ink-muted)" }}
          >
            Узнать подробнее
          </button>
        </div>
      </div>

      {/* Right: dark panel */}
      <div
        className="relative flex flex-col justify-between p-10 lg:p-14"
        style={{ background: "var(--color-ink)" }}
      >
        {/* Photo placeholder */}
        <div
          className="flex-1 rounded-2xl mb-8 flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.05)", minHeight: "260px" }}
        >
          <div className="text-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
              style={{ background: "var(--color-sand)" }}
            >
              <span className="text-white text-xl">▶</span>
            </div>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
              Превью тренировки
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Тренировок", value: "12" },
            { label: "Минут / день", value: "30" },
            { label: "Недель", value: "4 +3" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl px-4 py-4 text-center"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <p
                className="text-3xl font-bold leading-none mb-1"
                style={{ fontFamily: "var(--font-display)", color: "var(--color-sand)" }}
              >
                {s.value}
              </p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
