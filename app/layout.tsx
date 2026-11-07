import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Frank_Ruhl_Libre, Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const hebrew = Frank_Ruhl_Libre({
  variable: "--font-hebrew",
  subsets: ["hebrew", "latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "NameFlyrt — Decodifica su nombre. Conquista su alma.",
  description:
    "La primera plataforma de inteligencia romántica basada en psicología antigua y etimología. Únete a la lista de espera.",
  openGraph: {
    title: "NameFlyrt",
    description: "Decodifica su nombre. Conquista su alma.",
    images: ["/logo.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#05040d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${display.variable} ${hebrew.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
