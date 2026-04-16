import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Домашние тренировки для здоровья суставов и мобильности всего тела",
  description:
    "Дискомфорт, скованность, зажимы, боль уйдут за 12 тренировок. 30 минут в день, дома, без оборудования. Доступ сразу после оплаты.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
