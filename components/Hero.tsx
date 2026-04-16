"use client";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20 pb-16 md:px-16 lg:px-24 max-w-7xl mx-auto w-full">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: text */}
        <div className="flex flex-col gap-8">
          {/* Label */}
          <span
            className="text-sm font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--color-sand)" }}
          >
            Онлайн-курс
          </span>

          {/* Headline */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl leading-tight font-bold"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
          >
            Домашние тренировки
            <br />
            <span style={{ color: "var(--color-sand)" }}>для здоровья суставов</span>
            <br />
            и мобильности тела
          </h1>

          {/* Subheading */}
          <p
            className="text-lg md:text-xl leading-relaxed max-w-lg"
            style={{ color: "var(--color-ink-muted)" }}
          >
            Дискомфорт, скованность, зажимы, боль{" "}
            <strong style={{ color: "var(--color-ink)" }}>
              уйдут за 12 тренировок
            </strong>{" "}
            — базовых 30-минутных тренировок на мобильность
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <button
              className="px-8 py-4 text-base font-semibold rounded-full transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              style={{ background: "var(--color-ink)", color: "#fff" }}
            >
              Купить за 2 000 ₽
            </button>
            <button
              className="px-8 py-4 text-base font-medium rounded-full border transition-all duration-200 hover:bg-sand-light cursor-pointer"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-ink-muted)",
              }}
              onClick={() => {
                document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Узнать подробнее
            </button>
          </div>
        </div>

        {/* Right: decorative card */}
        <div className="relative hidden lg:flex justify-end">
          <div
            className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden flex items-end p-8"
            style={{ background: "var(--color-sand-light)" }}
          >
            {/* Decorative circles */}
            <div
              className="absolute top-8 right-8 w-32 h-32 rounded-full opacity-30"
              style={{ background: "var(--color-sand)" }}
            />
            <div
              className="absolute top-24 left-8 w-16 h-16 rounded-full opacity-20"
              style={{ background: "var(--color-sand)" }}
            />

            {/* Stats */}
            <div className="relative z-10 flex flex-col gap-3 w-full">
              <div
                className="flex items-center justify-between rounded-2xl px-5 py-4"
                style={{ background: "var(--color-card)" }}
              >
                <span className="text-sm" style={{ color: "var(--color-ink-muted)" }}>
                  Длительность
                </span>
                <span className="font-semibold text-sm" style={{ color: "var(--color-ink)" }}>
                  4 недели
                </span>
              </div>
              <div
                className="flex items-center justify-between rounded-2xl px-5 py-4"
                style={{ background: "var(--color-card)" }}
              >
                <span className="text-sm" style={{ color: "var(--color-ink-muted)" }}>
                  Тренировок
                </span>
                <span className="font-semibold text-sm" style={{ color: "var(--color-ink)" }}>
                  12 занятий
                </span>
              </div>
              <div
                className="flex items-center justify-between rounded-2xl px-5 py-4"
                style={{ background: "var(--color-card)" }}
              >
                <span className="text-sm" style={{ color: "var(--color-ink-muted)" }}>
                  Формат
                </span>
                <span className="font-semibold text-sm" style={{ color: "var(--color-ink)" }}>
                  30 мин / запись
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
