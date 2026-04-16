const steps = [
  { num: "01", title: "Оплачиваете курс", desc: "После оплаты вы получите на e-mail логин и пароль от личного кабинета с тренировками" },
  { num: "02", title: "Заходите на платформу", desc: "Уроки можно включать на компьютере, планшете или телефоне" },
  { num: "03", title: "Тренируетесь", desc: "Выполняйте тренировки в удобное время. Доступ сразу после оплаты — 4 недели + 3 бонусных" },
];

export default function HowToJoin() {
  return (
    <section className="w-full px-6 py-16 md:px-16 lg:px-24 max-w-6xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-10" style={{ color: "var(--color-ink)" }}>
        Как стать участником
      </h2>

      <div className="flex flex-col gap-4 mb-12">
        {steps.map((s, i) => (
          <div
            key={s.num}
            className="flex items-start gap-6 rounded-xl px-6 py-6"
            style={{ background: "var(--color-bg-alt)" }}
          >
            <span
              className="text-3xl font-bold flex-shrink-0 w-12"
              style={{ color: "var(--color-accent)" }}
            >
              {s.num}
            </span>
            <div>
              <p className="font-semibold text-base mb-1" style={{ color: "var(--color-ink)" }}>
                {s.title}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="rounded-2xl px-8 py-10 text-center"
        style={{ background: "var(--color-accent-light)" }}
      >
        <p className="text-sm mb-1" style={{ color: "var(--color-ink-muted)" }}>
          Доступ сразу после оплаты
        </p>
        <p className="text-xl font-bold mb-6" style={{ color: "var(--color-ink)" }}>
          4 недели тренировок + 3 бонусных недели
        </p>
        <button
          className="px-12 py-4 rounded-full font-bold text-white text-base transition-all hover:opacity-90 cursor-pointer"
          style={{ background: "var(--color-accent)" }}
        >
          Купить курс — 2 000 ₽
        </button>
        <p className="text-sm mt-4" style={{ color: "var(--color-ink-light)" }}>
          Компьютер, планшет, телефон — тренируйтесь где удобно
        </p>
      </div>
    </section>
  );
}
