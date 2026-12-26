import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

// "Inter Display" in the template = Inter at its display optical size
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], axes: ["opsz"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://progrex.framer.website"),
  title: "Progrex — Gym & Personal Coaching Site",
  description:
    "Build strength, discipline, and real results with personalized coaching designed around your lifestyle and goals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable}`}>
      <body>
        <Cursor />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
