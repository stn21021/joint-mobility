const steps = [
  {
    num: "01",
    title: "Оплатите курс",
    desc: "2 000 ₽ за 4 недели тренировок + 3 бонусных недели",
  },
  {
    num: "02",
    title: "Получите доступ",
    desc: "На ваш e-mail придёт логин и пароль от личного кабинета",
  },
  {
    num: "03",
    title: "Зайдите на платформу",
    desc: "Уроки доступны на компьютере, планшете или телефоне",
  },
  {
    num: "04",
    title: "Тренируйтесь",
    desc: "Выполняйте тренировки в удобное время, делитесь впечатлениями",
  },
];

export default function HowToJoin() {
  return (
    <section
      className="px-6 py-20 md:px-16 lg:px-24"
      style={{ background: "var(--color-ink)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-3 mb-14">
          <span
            className="text-sm font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--color-sand)" }}
          >
            Участие
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Как стать участником
          </h2>
        </div>

        {/* Steps — staircase style */}
        <div className="flex flex-col gap-3 mb-14">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="flex items-center gap-6 rounded-2xl px-6 py-5 transition-all duration-200"
              style={{
                background: `rgba(255,255,255,${0.04 + i * 0.025})`,
                marginLeft: `${i * 24}px`,
              }}
            >
              {/* Step number */}
              <span
                className="text-3xl font-bold flex-shrink-0 w-14 text-center"
                style={{ fontFamily: "var(--font-display)", color: "var(--color-sand)" }}
              >
                {step.num}
              </span>

              {/* Divider */}
              <div className="w-px h-10 flex-shrink-0" style={{ background: "rgba(255,255,255,0.1)" }} />

              {/* Content */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 flex-1">
                <p className="font-semibold text-white text-base min-w-[160px]">{step.title}</p>
                <p className="text-sm leading-relaxed text-white/50">{step.desc}</p>
              </div>

              {/* Progress bar */}
              <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                <div
                  className="h-1 rounded-full"
                  style={{
                    background: "var(--color-sand)",
                    width: `${(i + 1) * 22}px`,
                    opacity: 0.6 + i * 0.1,
                  }}
                />
                <span className="text-xs text-white/30">{(i + 1) * 25}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="flex flex-col items-center text-center gap-6">
          <div>
            <p className="text-white/60 text-sm mb-2">Доступ сразу после оплаты</p>
            <p className="text-white text-xl font-semibold">
              4 недели тренировок + 3 бонусных недели
            </p>
          </div>
          <button
            className="px-10 py-4 text-base font-bold rounded-full transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            style={{ background: "var(--color-sand)", color: "var(--color-ink)" }}
          >
            Купить курс — 2 000 ₽
          </button>
          <p className="text-white/30 text-sm">
            Компьютер, планшет, телефон — тренируйтесь где удобно
          </p>
        </div>
      </div>
    </section>
  );
}
