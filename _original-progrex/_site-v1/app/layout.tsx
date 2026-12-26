import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { brand } from "@/content/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

// "Inter Display" in the template = Inter at its display optical size
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], axes: ["opsz"] });

const title = `${brand} | Online fitness coaching`;
const description =
  "Real client transformations, a plan that fits your day, and a 30-minute video call every week. 16, 24 and 52 week plans.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3123"),
  title,
  description,
  openGraph: { title, description, type: "website" },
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
