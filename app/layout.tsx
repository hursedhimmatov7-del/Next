import type { Metadata } from "next";
import { Chakra_Petch, Inter, Orbitron } from "next/font/google";
import Link from "next/link";
import Nav from "./nav";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "GYM24",
  description: "Strength, cardio and mobility training with a coach. Memberships from $29 a month.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable} ${chakraPetch.variable} h-full antialiased`}>
      <body className="min-h-full overflow-x-hidden bg-[#0b0b0b] font-sans text-white">
        <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-[#0b0b0b] to-transparent px-5 pb-6 pt-3">
          <Nav />
        </header>
        {children}
        <footer className="relative flex flex-col gap-4 border-t border-white/10 px-5 py-8 text-sm tracking-[-0.03em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="font-logo text-xl font-semibold tracking-normal text-white">GYM24</Link>
          <p>Open every day, 6 am to 11 pm</p>
          <p>© 2026 GYM24</p>
        </footer>
      </body>
    </html>
  );
}
