import type { Metadata } from "next";
import { Fraunces, Lexend } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal"],
  axes: ["SOFT", "opsz"],
});

export const metadata: Metadata = {
  title: "Los Pollis · Snacks, elotes y más",
  description:
    "Menú oficial de Los Pollis: elotes, preparados, postres, paletas y bebidas. Con mini juego del pollito volador.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${lexend.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
