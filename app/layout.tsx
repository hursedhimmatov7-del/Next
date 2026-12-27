import type { Metadata, Viewport } from "next";
import { Geologica } from "next/font/google";
import "./globals.css";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "cyrillic"],
});

const title = "Хуршед Химматов, junior frontend developer";
const description = "Frontend-разработчик из Душанбе. React, Next.js, TypeScript. Проекты Karzgirak и Flowlane.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "ru_RU" },
};

export const viewport: Viewport = {
  themeColor: "#121214",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${geologica.variable} antialiased`}>
      <body className="bg-night font-sans font-light text-paper">{children}</body>
    </html>
  );
}
