export default function IsItForMe() {
  return (
    <section
      className="w-full px-6 py-16 md:px-16 lg:px-24"
      style={{ background: "var(--color-bg-alt)" }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-10" style={{ color: "var(--color-ink)" }}>
          Мне точно подойдёт эта программа?
        </h2>

        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {/* Yes */}
          <div
            className="rounded-xl p-7"
            style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="text-lg">✅</span>
              <p className="font-bold text-base" style={{ color: "var(--color-ink)" }}>Да, если</p>
            </div>
            <ul className="flex flex-col gap-3">
              {[
                "Вы найдёте 30 минут в день для себя",
                "Хотите работать с телом через движение",
                "Готовы двигаться плавно и методично",
                "Понимаете, что результат приходит с регулярностью",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                  <span style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: 2 }}>—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* No */}
          <div
            className="rounded-xl p-7"
            style={{ background: "var(--color-ink)", border: "1px solid var(--color-ink)" }}
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="text-lg">❗️</span>
              <p className="font-bold text-base text-white">Нет, если</p>
            </div>
            <ul className="flex flex-col gap-3">
              {[
                "Хочется тренировок «30 приседаний за минуту»",
                "Вам нужно быстрее, выше, сильнее",
                "Нет готовности двигаться размеренно",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-white/60">
                  <span className="text-white/40 flex-shrink-0" style={{ marginTop: 2 }}>—</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-white/70 mt-5 pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              Тренироваться через движения и упахиваться до потери пульса —{" "}
              <strong className="text-white">разные вещи.</strong>
            </p>
          </div>
        </div>

        <div className="text-center">
          <button
            className="px-10 py-4 rounded-full font-semibold text-white text-base transition-all hover:opacity-90 cursor-pointer"
            style={{ background: "var(--color-accent)" }}
          >
            Оплатить курс
          </button>
        </div>
      </div>
    </section>
  );
}
