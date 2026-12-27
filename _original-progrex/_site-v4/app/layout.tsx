import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Intro } from "@/components/Intro";
import { Nav } from "@/components/Nav";
import { StickyCta } from "@/components/StickyCta";
import { brand, defaultLook, looks } from "@/content/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/Archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  adjustFontFallback: false,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
// Archivo keeps the rupee sign in its extended file, so it ships as a one-character font
const rupee = localFont({
  src: "./fonts/Archivo-rupee.woff2",
  weight: "100 900",
  variable: "--font-rupee",
  adjustFontFallback: false,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
// Only the letters in "Coach Ajeenkya", for the logo
const logo = localFont({
  src: "./fonts/Archivo-name.woff2",
  weight: "100 900",
  variable: "--font-logo",
  adjustFontFallback: false,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

// Colours are set before first paint so the page never flashes the wrong look.
// A link can carry the choice: ?look=volt&mode=light
const lookScript = `(function(d){
var L=${JSON.stringify(looks.map((l) => l.id))},M=["dark","light"],q=new URLSearchParams(location.search);
function pick(k,o,f){var v=q.get(k);try{if(o.indexOf(v)>-1)localStorage.setItem(k,v);else v=localStorage.getItem(k)}catch(e){}return o.indexOf(v)>-1?v:f}
d.dataset.look=pick("look",L,"${defaultLook.look}");d.dataset.mode=pick("mode",M,"${defaultLook.mode}");
})(document.documentElement)`;

// Runs before first paint, so a returning visitor never sees the opening screen flash and
// anyone in a hurry can skip it (click, key, scroll or swipe) without waiting for React.
const introScript = `;(function(d){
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
      data-look={defaultLook.look}
      data-mode={defaultLook.mode}
      className={`${archivo.variable} ${rupee.variable} ${logo.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: lookScript + introScript }} />
      </head>
      <body>
        <Intro />
        <Nav />
        <main>{children}</main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}
