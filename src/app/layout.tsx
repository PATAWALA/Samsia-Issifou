import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { profil } from "./profil";
import "./globals.css";

const titre = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--titre",
});
const texte = Inter({ subsets: ["latin"], variable: "--texte" });

const nomComplet = `${profil.prenom} ${profil.nom}`.trim();

export const metadata: Metadata = {
  title: `${nomComplet} · Comptabilité & Finance`,
  description: profil.presentation,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`}>
      <body>{children}</body>
    </html>
  );
}
