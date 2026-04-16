export default function WhyItWorks() {
  return (
    <section className="w-full px-6 py-16 md:px-16 lg:px-24 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: "var(--color-ink)" }}>
            Почему это работает
          </h2>
          <p
            className="text-lg font-semibold mb-4 leading-snug"
            style={{ color: "var(--color-ink)" }}
          >
            Когда тело начинает правильно работать, дискомфорт, скованность и тонус уходят сами
          </p>
          <p className="text-base leading-relaxed mb-4" style={{ color: "var(--color-ink-muted)" }}>
            Потому что мышцы качают кровь, кровь приносит питательные вещества в суставы и ткани рядом, боль уходит, ткани адаптируются — и дискомфорта больше нет.
          </p>
          <p className="text-base leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
            Это не магия.{" "}
            <strong style={{ color: "var(--color-ink)" }}>Это физиология и механика тела.</strong>{" "}
            Но большинство про это просто не знают.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {[
            { icon: "💪", title: "Мышцы работают", desc: "Движение активирует мышечные волокна и запускает кровоток" },
            { icon: "🩸", title: "Кровь несёт питание", desc: "Суставы и ткани получают кислород и питательные вещества" },
            { icon: "🔄", title: "Ткани адаптируются", desc: "Регулярность → тело перестраивается, дискомфорт исчезает" },
          ].map((c) => (
            <div
              key={c.title}
              className="flex items-start gap-4 rounded-xl px-5 py-5"
              style={{ background: "var(--color-bg-alt)" }}
            >
              <span className="text-2xl">{c.icon}</span>
              <div>
                <p className="font-semibold mb-1" style={{ color: "var(--color-ink)" }}>{c.title}</p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
