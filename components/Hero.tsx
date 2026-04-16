"use client";

export default function Hero() {
  return (
    <section className="w-full px-6 pt-16 pb-12 md:px-16 lg:px-24 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div className="flex flex-col gap-6">
          <h1
            className="text-4xl md:text-5xl font-bold leading-tight"
            style={{ color: "var(--color-ink)" }}
          >
            Домашние тренировки для здоровья суставов и мобильности всего тела
          </h1>

          <p className="text-lg leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
            Дискомфорт, скованность, зажимы, боль{" "}
            <strong style={{ color: "var(--color-ink)" }}>
              уйдут за 12 тренировок
            </strong>{" "}
            — базовых 30-минутных тренировок на мобильность
          </p>

          <div
            className="flex items-center gap-3 rounded-xl px-5 py-4 text-sm"
            style={{ background: "var(--color-accent-light)", color: "var(--color-ink)" }}
          >
            <span className="text-base">📅</span>
            <span>
              <strong>4 недели + 3 бонусных</strong> — доступ сразу после оплаты
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              className="px-8 py-4 rounded-full font-semibold text-white text-base transition-all hover:opacity-90 cursor-pointer"
              style={{ background: "var(--color-accent)" }}
            >
              Оплатить курс — 2 000 ₽
            </button>
            <button
              className="px-8 py-4 rounded-full font-medium text-base border transition-all cursor-pointer"
              style={{ borderColor: "var(--color-border)", color: "var(--color-ink-muted)" }}
              onClick={() =>
                document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Узнать подробнее
            </button>
          </div>

          <p className="text-sm" style={{ color: "var(--color-ink-light)" }}>
            Тренировки в записи · 30 минут в день · Дома без оборудования
          </p>
        </div>

        {/* Right */}
        <div
          className="hidden lg:grid grid-cols-2 gap-3"
        >
          {[
            { num: "12", label: "тренировок" },
            { num: "30", label: "минут в день" },
            { num: "4", label: "недели" },
            { num: "0", label: "оборудования" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-6 flex flex-col gap-2"
              style={{ background: "var(--color-bg-alt)" }}
            >
              <span
                className="text-4xl font-bold"
                style={{ color: "var(--color-accent)" }}
              >
                {s.num}
              </span>
              <span className="text-sm" style={{ color: "var(--color-ink-muted)" }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
