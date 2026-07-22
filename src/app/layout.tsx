import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kablab — Kategori Oyunu",
  description:
    "Zar at, kategoriyi gör ve süre dolmadan o kadar şey söyle! Eğlenceli Türk parti oyunu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
