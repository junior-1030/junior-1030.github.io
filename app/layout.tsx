import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { perfil } from "@/data/perfil";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: `${perfil.nombre} · ${perfil.rol}`,
  description: perfil.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={archivo.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
