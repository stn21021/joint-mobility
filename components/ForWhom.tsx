const items = [
  "Чувствуете своё тело скованным и деревянным",
  "Хотите оздоровить суставы и начать с чего-то простого",
  "Есть частые боли в спине, между лопаток, в шее или крестце",
  "Вы не довольны своей осанкой",
  "Есть грыжи и протрузии позвоночника — нужны безопасные тренировки",
  "Ваши тренировки не приносят никакого результата",
  "Вы давно не занимались фитнесом и хотите плавно начать",
  "Хотите подтянуть тело без отёков, в спокойном темпе, без гонки",
];

export default function ForWhom() {
  return (
    <section
      className="px-6 py-20 md:px-16 lg:px-24"
      style={{ background: "var(--color-sand-light)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-3 mb-12">
          <span
            className="text-sm font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--color-sand)" }}
          >
            Для кого
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
          >
            Комплекс подойдёт вам, если
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl px-5 py-6 flex flex-col gap-3"
              style={{ background: "var(--color-card)" }}
            >
              <span
                className="text-lg font-bold"
                style={{ fontFamily: "var(--font-display)", color: "var(--color-sand)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink)" }}>
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
