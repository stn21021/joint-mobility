import Hero from "@/components/Hero";
import HeroV2 from "@/components/hero-variants/HeroV2";
import HeroV3 from "@/components/hero-variants/HeroV3";

function Label({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div
      className="flex items-center gap-4 px-8 py-4 border-b"
      style={{
        background: "#fff",
        borderColor: "#e5e5e5",
        fontFamily: "var(--font-body)",
      }}
    >
      <span
        className="text-2xl font-bold"
        style={{ fontFamily: "var(--font-display)", color: "#C4A882" }}
      >
        {num}
      </span>
      <div>
        <p className="font-semibold text-sm" style={{ color: "#1A1A1A" }}>
          {title}
        </p>
        <p className="text-xs" style={{ color: "#4A4A4A" }}>
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function VariantsPage() {
  return (
    <div>
      {/* Variant A */}
      <Label
        num="A"
        title="Текущий вариант — две колонки с карточкой"
        desc="Текст слева, декоративная карточка со статами справа"
      />
      <Hero />

      <div style={{ height: "2px", background: "#e5e5e5" }} />

      {/* Variant B */}
      <Label
        num="B"
        title="Split Dark — левая кремовая, правая тёмная"
        desc="Крупная типографика, фото-заглушка справа, статы внизу тёмной панели"
      />
      <HeroV2 />

      <div style={{ height: "2px", background: "#e5e5e5" }} />

      {/* Variant C */}
      <Label
        num="C"
        title="Centered Magazine — всё по центру, гигантская «12» фоном"
        desc="Журнальная композиция, полоса статов внизу экрана"
      />
      <HeroV3 />
    </div>
  );
}
