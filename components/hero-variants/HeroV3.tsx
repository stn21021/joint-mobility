"use client";

// Variant C: Centered magazine — full-width centered, giant "12" background number, inline stats strip
export default function HeroV3() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden"
      style={{ background: "var(--color-cream)" }}
    >
      {/* Giant background number */}
      <span
        className="absolute select-none pointer-events-none font-bold leading-none"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(200px, 40vw, 520px)",
          color: "rgba(196,168,130,0.08)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -52%)",
          whiteSpace: "nowrap",
        }}
      >
        12
      </span>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-7 max-w-3xl">
        <span
          className="text-xs font-semibold uppercase tracking-[0.3em]"
          style={{ color: "var(--color-sand)" }}
        >
          Онлайн-курс на мобильность
        </span>

        <h1
          className="font-bold leading-tight"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-ink)",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
          }}
        >
          Домашние тренировки
          <br />
          <span style={{ color: "var(--color-sand)", fontStyle: "italic" }}>
            для здоровья суставов
          </span>
          <br />
          и мобильности тела
        </h1>

        <p
          className="text-lg leading-relaxed max-w-xl"
          style={{ color: "var(--color-ink-muted)" }}
        >
          Дискомфорт, скованность, зажимы, боль{" "}
          <strong style={{ color: "var(--color-ink)" }}>уйдут за 12 тренировок</strong> —
          базовых 30-минутных тренировок на мобильность
        </p>

        <button
          className="px-10 py-4 text-base font-bold rounded-full transition-all hover:opacity-90 hover:scale-[1.02] cursor-pointer"
          style={{ background: "var(--color-ink)", color: "#fff" }}
        >
          Купить за 2 000 ₽
        </button>
      </div>

      {/* Bottom stats strip */}
      <div
        className="absolute bottom-0 left-0 right-0 flex divide-x"
        style={{ borderTop: "1px solid var(--color-border)" }}
      >
        {[
          { num: "12", label: "тренировок" },
          { num: "30", label: "минут в день" },
          { num: "4", label: "недели" },
          { num: "3", label: "бонусных недели" },
          { num: "0", label: "оборудования" },
        ].map((s) => (
          <div
            key={s.label}
            className="flex-1 flex flex-col items-center justify-center py-5 gap-1"
            style={{ borderColor: "var(--color-border)", background: "var(--color-cream)" }}
          >
            <span
              className="text-xl font-bold"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
            >
              {s.num}
            </span>
            <span
              className="text-xs"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
