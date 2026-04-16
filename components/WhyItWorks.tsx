export default function WhyItWorks() {
  return (
    <section
      className="px-6 py-20 md:px-16 lg:px-24"
      style={{ background: "var(--color-sand-light)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div>
            <span
              className="text-sm font-medium uppercase tracking-[0.2em]"
              style={{ color: "var(--color-sand)" }}
            >
              Механика
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold mt-3 mb-6"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
            >
              Почему это работает
            </h2>
            <p
              className="text-xl font-semibold mb-4 leading-snug"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
            >
              Когда тело начинает правильно работать, дискомфорт, скованность и тонус уходят сами
            </p>
            <p className="text-base leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
              Потому что мышцы качают кровь, кровь приносит питательные вещества в суставы и ткани
              рядом, боль уходит, ткани адаптируются — и дискомфорта больше нет.
            </p>
            <p className="text-base leading-relaxed mt-4" style={{ color: "var(--color-ink-muted)" }}>
              Это не магия. <strong style={{ color: "var(--color-ink)" }}>Это физиология и механика тела.</strong> Но большинство про это
              просто не знают.
            </p>
          </div>

          {/* Right: process cards */}
          <div className="flex flex-col gap-4">
            {[
              { icon: "💪", title: "Мышцы работают", desc: "Движение активирует мышечные волокна и запускает кровоток" },
              { icon: "🩸", title: "Кровь несёт питание", desc: "Суставы и ткани получают кислород и питательные вещества" },
              { icon: "🔄", title: "Ткани адаптируются", desc: "Регулярность → тело перестраивается и дискомфорт исчезает" },
            ].map((card) => (
              <div
                key={card.title}
                className="flex items-start gap-4 rounded-2xl px-5 py-5"
                style={{ background: "var(--color-card)" }}
              >
                <span className="text-2xl">{card.icon}</span>
                <div>
                  <p className="font-semibold mb-1" style={{ color: "var(--color-ink)" }}>
                    {card.title}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
