const items = [
  "Есть частые боли в спине, между лопаток, в шее или крестце",
  "Вы не довольны своей осанкой",
  "Хотите оздоровить суставы и начать с чего-то простого",
  "Есть грыжи и протрузии позвоночника, и нужны безопасные тренировки",
  "Ваши тренировки не приносят никакого результата",
  "Вы давно не занимались фитнесом и хотите плавно начать",
  "Хотите подтянуть тело без отёков, в спокойном темпе, без гонки и литров пота",
  "Чувствуете своё тело скованным и деревянным",
];

export default function ForWhom() {
  return (
    <section className="w-full px-6 py-16 md:px-16 lg:px-24 max-w-6xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: "var(--color-ink)" }}>
        Комплекс упражнений подходит вам, если
      </h2>
      <p className="text-base mb-10" style={{ color: "var(--color-ink-muted)" }}>
        Тренировки начального уровня, дома, без оборудования
      </p>

      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-xl px-5 py-4"
            style={{ background: "var(--color-bg-alt)" }}
          >
            <span
              className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white mt-0.5"
              style={{ background: "var(--color-accent)" }}
            >
              ✓
            </span>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink)" }}>
              {item}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 items-start">
        <button
          className="px-10 py-4 rounded-full font-semibold text-white text-base transition-all hover:opacity-90 cursor-pointer"
          style={{ background: "var(--color-accent)" }}
        >
          Оплатить участие
        </button>
      </div>
    </section>
  );
}
