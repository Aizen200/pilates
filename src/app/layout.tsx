import type { Metadata, Viewport } from "next";
import Loader from "@/components/Loader";
import Motion from "@/components/Motion";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `Free Pilates Trial in Kandivali | ${site.name}`,
  description:
    "Book a free Reformer & Mat Pilates trial class in Kandivali West, Mumbai. Small groups, certified instructors, beginner-friendly for all ages.",
};

export const viewport: Viewport = {
  themeColor: "#f8f6f0",
};

// Runs before paint: enables JS-only reveal styles and skips the loader
// on repeat page views within the same browser session.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('loader-seen'))d.setAttribute('data-seen','');else sessionStorage.setItem('loader-seen','1');}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-full">
        <Loader />
        {children}
        <Motion />
      </body>
    </html>
  );
}
