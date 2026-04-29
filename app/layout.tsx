import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { config } from "../config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: config.name,
  description: config.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { brand, accent, bg } = config.colors;
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <head>
        <style>{`
          :root {
            --color-brand: ${brand};
            --color-accent: ${accent};
            --color-bg: ${bg};
          }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
