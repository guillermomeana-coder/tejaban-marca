import type { Metadata } from "next";
import { Montserrat, DM_Serif_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "./components/Preloader";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "El Tejaban by Miguel's — Propuestas de Marca",
  description:
    "Guía interactiva de identidad visual. 17 logos, 4 direcciones, 68 combinaciones. Mérida 2027.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${dmSerif.variable} ${jetbrains.variable} antialiased`}
    >
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
