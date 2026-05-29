import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Thirty-Eight Letters to a Son · A Bilingual Reading of the Chinese Self-Help Classic Attributed to Rockefeller";
const TITLE_ZH = "洛克菲勒留给儿子的38封信 · 双语读本";
const DESC =
  "A bilingual scholarly companion to the Chinese-language self-help classic 《洛克菲勒留给儿子的38封信》 — thirty-eight short letters of paternal business and life advice attributed to John D. Rockefeller. Each letter paired with its original Chinese, the book's four 'classical maxims,' a concise English summary, and a one-line takeaway. Five thematic rooms — Mind, Stratagem, Cultivation, Wealth, Standing in the World. With an honest note on the historical authenticity of the letters as Rockefeller correspondence.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rockefeller-letters.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "Rockefeller", "John D. Rockefeller", "Rockefeller letters", "letters to son",
    "Chinese self-help", "business wisdom", "Gilded Age", "Standard Oil",
    "wealth ethics", "philanthropy", "diligence", "discipline", "ambition",
    "luck", "strategy", "partnership", "patience", "courage",
    "洛克菲勒", "洛克菲勒留给儿子的38封信", "洛克菲勒家书", "九州出版社",
    "经商智慧", "中文自助", "勤奋", "自律", "抱负", "胆识",
    "策略", "合作", "忍耐", "财富伦理", "慈善", "标准石油",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Thirty-Eight Letters to a Son · 洛克菲勒留给儿子的38封信 — A Bilingual Reading" }],
    title: TITLE_EN,
    description:
      "A bilingual scholarly companion to the 38 letters — Mind, Stratagem, Cultivation, Wealth, Standing in the World — with honest provenance.",
    url: "https://rockefeller-letters.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Dear John — let me tell you what I would have wanted to know. A bilingual reading of the Chinese self-help classic.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0808" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://rockefeller-letters.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
              about: {
                "@type": "Book",
                name: "洛克菲勒留给儿子的38封信",
                alternateName: "Thirty-Eight Letters to a Son",
                inLanguage: "zh-CN",
                publisher: { "@type": "Organization", name: "九州出版社" },
              },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
