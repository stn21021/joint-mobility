"use client";

const steps = [
  { num: "①", text: "Видеотренировки проходят в личном кабинете на платформе. Смотреть можно на телефоне, планшете или компьютере." },
  { num: "②", text: "Сразу после оплаты вы получите логин и пароль от личного кабинета." },
  { num: "③", text: "Курс содержит 12 неповторяющихся тренировок. Каждая — 30 минут. 3 тренировки в неделю." },
  { num: "④", text: "Перед каждой тренировкой — видео-инструкция с разбором техники движений." },
  { num: "⑤", text: "Текстовая инструкция и GIF с последовательностью упражнений. Посмотрели технику, посмотрели GIF — начали." },
  { num: "⑥", text: "Тренировки можно останавливать и перематывать. Занимайтесь в любое удобное время." },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full px-6 py-16 md:px-16 lg:px-24"
      style={{ background: "var(--color-bg-alt)" }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-10" style={{ color: "var(--color-ink)" }}>
          Как проходят занятия
        </h2>

        <div className="flex flex-col gap-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="flex items-start gap-4 rounded-xl px-6 py-5"
              style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}
            >
              <span
                className="text-xl font-bold flex-shrink-0 w-8 text-center"
                style={{ color: "var(--color-accent)" }}
              >
                {s.num}
              </span>
              <p className="text-base leading-relaxed" style={{ color: "var(--color-ink)" }}>
                {s.text}
              </p>
            </div>
          ))}
        </div>

        {/* GIF previews */}
        <div className="grid md:grid-cols-2 gap-4 mt-8">
          <div
            className="rounded-xl aspect-video flex flex-col items-center justify-center gap-3"
            style={{ background: "var(--color-border)" }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: "var(--color-accent)" }}
            >
              <span className="text-white text-lg">▶</span>
            </div>
            <p className="text-sm font-medium" style={{ color: "var(--color-ink-muted)" }}>
              Пример упражнения — GIF
            </p>
          </div>
          <div
            className="rounded-xl aspect-video flex flex-col items-center justify-center gap-3"
            style={{ background: "var(--color-border)" }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: "var(--color-accent)" }}
            >
              <span className="text-white text-lg">▶</span>
            </div>
            <p className="text-sm font-medium" style={{ color: "var(--color-ink-muted)" }}>
              Пример упражнения — GIF
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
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
