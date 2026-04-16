export default function Badges() {
  return (
    <section
      className="w-full px-6 py-8 md:px-16 lg:px-24"
      style={{ borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}
    >
      <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-6 text-center">
        {[
          { num: "2 000 ₽", label: "за полный курс" },
          { num: "7 недель", label: "4 основных + 3 бонусных" },
          { num: "30 мин", label: "каждая тренировка" },
        ].map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <span className="text-2xl font-bold" style={{ color: "var(--color-ink)" }}>
              {item.num}
            </span>
            <span className="text-sm" style={{ color: "var(--color-ink-muted)" }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
