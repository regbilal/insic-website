import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "INSIC Coaching | Institut de Neurosciences et de Coaching Maroc",
  description:
    "Depuis plus de 15 ans, l'INSIC accompagne professionnels, familles et institutions au Maroc : coaching, formation Master Coach, hypnothérapie et consulting.",
  metadataBase: new URL("https://insiconsulting.com"),
  openGraph: {
    title: "INSIC — Institut de Neurosciences et de Coaching",
    description:
      "L'expertise scientifique au service de la transformation humaine.",
    url: "https://insiconsulting.com",
    siteName: "INSIC",
    locale: "fr_MA",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}