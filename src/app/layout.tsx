
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
  adjustFontFallback: true,
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: "Pasito - Aprende paso a paso",
  description:
    "Instrucciones digitales simples y accesibles, diseñadas para todos. Recorridos guiados paso a paso con audio y texto claro.",
  keywords: [
    "accesibilidad",
    "tutorial",
    "guía paso a paso",
    "instrucciones",
    "aprendizaje",
  ],
  authors: [{ name: "Pasito Team" }],
  robots: "index, follow",
  openGraph: {
    title: "Pasito - Aprende paso a paso",
    description: "Instrucciones digitales simples y accesibles para todos",
    type: "website",
    locale: "es_MX",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: '#340458',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full`} data-scroll-behavior="smooth">
      <body className={`${inter.className} min-h-full flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}
