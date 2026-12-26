import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { Intro } from "@/components/Intro";
import { Nav } from "@/components/Nav";
import { brand } from "@/content/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

// Same tall caps as his posters. The rupee sign lives in the extended file.
const bebas = localFont({ src: "./fonts/BebasNeue.woff2", variable: "--font-bebas", adjustFontFallback: false });
const bebasExt = localFont({
  src: "./fonts/BebasNeue-ext.woff2",
  variable: "--font-bebas-ext",
  adjustFontFallback: false,
  preload: false,
});

// Runs before first paint, so a returning visitor never sees the opening screen flash and
// anyone in a hurry can skip it (click, key, scroll or swipe) without waiting for React.
const introScript = `(function(d){
try{var s=sessionStorage;if(s.getItem("intro")){d.dataset.intro="seen";return}s.setItem("intro","1")}catch(e){}
var ev=["pointerdown","keydown","wheel","touchmove"];
function off(){ev.forEach(function(e){removeEventListener(e,skip)})}
function skip(){d.dataset.intro="skip";off()}
ev.forEach(function(e){addEventListener(e,skip,{passive:true})});
setTimeout(off,2200);
})(document.documentElement)`;

const title = `${brand} | Online fitness coaching`;
const description =
  "Real client transformations, a plan that fits your day, and a 30-minute video call every week. 16, 24 and 52 week plans.";

export const metadata: Metadata = {
  // Absolute base for the share image. On Vercel this falls back to the project's production URL.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3123"),
  ),
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geist.variable} ${bebas.variable} ${bebasExt.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Intro />
        <Cursor />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
