import { common as brand, contact } from "@/data/template.json";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SiteMotion } from "@/components/layout/SiteMotion";
import { isPublic, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: brand.description,
  openGraph: { siteName: brand.name, type: "website", locale: "en_IN" },
  robots: isPublic ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#071329",
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: brand.name,
    description: brand.description,
    url: siteUrl,
    logo: new URL(brand.logo.src, siteUrl).href,
    email: contact.office.email,
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {isPublic && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
          />
        )}
        <SiteMotion>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SiteMotion>
      </body>
    </html>
  );
}
