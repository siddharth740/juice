import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Nano Banana | Premium Molecular Elixir",
  description: "Experience the world's first bio-synthesized, premium molecular banana juice. Formulated for high bio-availability, cell hydration, and atomic potassium enrichment.",
  keywords: "premium juice, nano banana, molecular gastronomy, energy elixir, potassium supplement, high-end wellness drink, luxury beverage",
  authors: [{ name: "Nano Banana Labs" }],
  openGraph: {
    title: "Nano Banana | Premium Molecular Elixir",
    description: "Experience the world's first bio-synthesized, premium molecular banana juice.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark no-scrollbar scroll-smooth">
      <body className={`${outfit.variable} font-sans bg-obsidian text-white antialiased`}>
        {/* Background grids and ambient glows */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100px_100px]" />
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-neon-yellow/5 blur-[150px] animate-pulse-slow" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-neon-green/5 blur-[150px] animate-pulse-slow" style={{ animationDelay: '4s' }} />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
