import type { Metadata } from "next";
import { Cinzel, Great_Vibes, Montserrat } from "next/font/google";
import "./globals.css";
import { weddingData } from "@/data/wedding";
import { LanguageProvider } from "@/lib/LanguageContext";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: weddingData.title.en,
  description: `Wedding Celebration of ${weddingData.couple.brideShort} & ${weddingData.couple.groomShort} on ${weddingData.date.dayNum} ${weddingData.date.month.en} ${weddingData.date.year}`,
  openGraph: {
    title: weddingData.title.en,
    description: `Wedding Celebration of ${weddingData.couple.brideShort} & ${weddingData.couple.groomShort}`,
    images: ["/og-image.jpg"], // Placeholder image
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${greatVibes.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
