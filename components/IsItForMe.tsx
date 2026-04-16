export default function IsItForMe() {
  return (
    <section className="px-6 py-20 md:px-16 lg:px-24 max-w-7xl mx-auto w-full">
      <div className="flex flex-col gap-3 mb-12">
        <span
          className="text-sm font-medium uppercase tracking-[0.2em]"
          style={{ color: "var(--color-sand)" }}
        >
          Подойдёт ли вам
        </span>
        <h2
          className="text-3xl md:text-4xl font-bold"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
        >
          Мне точно подойдёт эта программа?
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* YES */}
        <div
          className="rounded-2xl p-8 flex flex-col gap-5"
          style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: "#4CAF50" }}
            >
              ✓
            </span>
            <p className="text-lg font-bold" style={{ color: "var(--color-ink)" }}>
              Да, если
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {[
              "Вы найдёте 30 минут в день для себя",
              "Хотите работать с телом через движение",
              "Готовы двигаться плавно и методично",
              "Понимаете, что результат приходит с регулярностью",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                <span style={{ color: "#4CAF50", flexShrink: 0 }}>→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* NO */}
        <div
          className="rounded-2xl p-8 flex flex-col gap-5"
          style={{ background: "var(--color-ink)" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: "rgba(255,255,255,0.15)" }}
            >
              ✗
            </span>
            <p className="text-lg font-bold text-white">Нет, если</p>
          </div>
          <ul className="flex flex-col gap-3">
            {[
              "Хочется тренировок в стиле «30 приседаний за минуту»",
              "Вам нужно «быстрее, выше, сильнее»",
              "Нет готовности двигаться размеренно",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/60">
                <span className="text-white/40 flex-shrink-0">→</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-white/80 text-sm leading-relaxed mt-2 pt-4 border-t border-white/10">
            Тренироваться через движения и упахиваться до потери пульса —{" "}
            <strong className="text-white">разные вещи.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
