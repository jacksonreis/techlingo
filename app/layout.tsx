import type { Metadata, Viewport } from "next";
import "@fontsource-variable/urbanist";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Techlingo — tecnologia em 5 minutos por dia",
  description: "Aprenda lógica, Python e HTML com desafios curtos e práticos.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f4f4f5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
