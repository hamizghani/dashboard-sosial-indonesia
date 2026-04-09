import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dashboard Masalah Sosial Indonesia",
  description: "Analisis Kemiskinan & Pengangguran 34 Provinsi Indonesia 2020–2024",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full">
      <body className="min-h-full flex flex-col bg-[#F0F4F8]">{children}</body>
    </html>
  );
}
