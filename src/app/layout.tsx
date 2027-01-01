import type { Metadata } from "next";
import { Inter, Big_Shoulders } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import SiteHeader from "@/components/SiteHeader";
import { WizardProvider } from "@/components/WizardContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  verification: { yandex: "f10b278875d403b2" },
  metadataBase: new URL("https://fennixmedya.com"),
  title: {
    default: "Semih Hasanoğlu · Fennix Medya | İstanbul'da Reels Çekimi",
    template: "%s | Semih Hasanoğlu",
  },
  description:
    "İstanbul'da markalar için dikey sosyal medya videosu çekiyorum: Reels, TikTok, Shorts. Metinden kurguya tek elden, kamera önü koçluğu dahil. Ayda iki çekim günü, sekiz video, 40.000 ₺.",
  keywords: [
    "video prodüksiyon İstanbul",
    "kurumsal tanıtım filmi",
    "sosyal medya video çekimi",
    "Reels çekimi",
    "profesyonel video çekimi",
    "Fennix Medya",
    "Semih Hasanoğlu",
    "Semih Hasanoğlu videograf",
  ],
  authors: [{ name: "Semih Hasanoğlu" }],
  creator: "Semih Hasanoğlu",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://fennixmedya.com",
    siteName: "Semih Hasanoğlu · Fennix Medya",
    title: "Semih Hasanoğlu · Fennix Medya | İstanbul Video Prodüksiyon",
    description:
      "Metni birlikte kurarız, çekimi ve kurguyu ben yaparım. Ayda iki çekim günü, sekiz video. İstanbul.",
    // og:image, app/opengraph-image.tsx dosya konvansiyonundan otomatik gelir
  },
  twitter: {
    card: "summary_large_image",
    title: "Semih Hasanoğlu · Fennix Medya | İstanbul Video Prodüksiyon",
    description: "İstanbul'da markalar için video çekiyorum.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://fennixmedya.com",
  },
};

import CookieBanner from "@/components/CookieBanner";
import JsonLd from "@/components/JsonLd";
import SiteAnalytics from "@/components/SiteAnalytics";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="overflow-x-hidden" suppressHydrationWarning>
      <head>
        {/* Favicon is handled by Next.js icon.tsx automatically */}
        <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              "@id": "https://fennixmedya.com/#organization",
              name: "Fennix Medya",
              // Marka adı kademeli olarak "Semih Hasanoğlu"ya geçiyor (karar: Semih, 14 Aralık 2026).
              // Google İşletme Profili biçimi: "Fennix Medya: Semih Hasanoğlu".
              alternateName: ["Fennix Medya: Semih Hasanoğlu", "Semih Hasanoğlu"],
              image: "https://fennixmedya.com/opengraph-image",
              logo: "https://fennixmedya.com/apple-icon",
              description: "İstanbul'da işletmeler ve kişisel markalar için Instagram Reels, TikTok ve YouTube Shorts'a dikey video çekiyorum; metin, çekim ve kurgu tek elden. Aylık üretimin fiyatı 40.000 ₺. Kurumsal tanıtım filmi ve anahtar teslim stüdyo kurulumu da yapıyorum.",
              url: "https://fennixmedya.com",
              legalName: "Semih Hasanoğlu (şahıs şirketi)",
              telephone: "+905467407084",
              areaServed: { "@type": "City", name: "İstanbul" },
              address: { "@type": "PostalAddress", addressLocality: "İstanbul", addressCountry: "TR" },
              serviceType: ["Video Prodüksiyon", "Sosyal Medya Video Çekimi", "Kurumsal Tanıtım Filmi", "Anahtar Teslim Stüdyo Kurulumu"],
              founder: { "@type": "Person", "@id": "https://fennixmedya.com/#person", name: "Semih Hasanoğlu", jobTitle: "Videograf", url: "https://fennixmedya.com/hakkimizda", sameAs: ["https://www.youtube.com/@fennixmedya"] },
              priceRange: "Aylık 40.000 ₺ – 60.000 ₺",
              sameAs: [
                "https://www.instagram.com/fennixmedya",
                "https://www.linkedin.com/company/fennix-medya",
                // Google İşletme Profili (23 Eylül 2026) — paylaşım bağlantısı ve Knowledge Graph kimliği
                "https://share.google/veTnGkrDVmErLOFpO",
                "https://www.google.com/search?kgmid=/g/11zyxpr6h9"
              ],
              identifier: { "@type": "PropertyValue", propertyID: "Google Knowledge Graph", value: "/g/11zyxpr6h9" }
            },
            { "@type": "WebSite", "@id": "https://fennixmedya.com/#website", name: "Semih Hasanoğlu · Fennix Medya", alternateName: ["Fennix Medya", "Semih Hasanoğlu"], url: "https://fennixmedya.com", publisher: { "@id": "https://fennixmedya.com/#organization" } },
          ],
        }} />
      </head>
      <body className={`${inter.variable} ${bigShoulders.variable} font-body antialiased overflow-x-hidden relative w-full`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <a href="#icerik" className="skip-link">
            Ana içeriğe atla
          </a>
          <WizardProvider>
            <SmoothScroll>
            <div className="relative flex flex-col min-h-screen overflow-x-clip w-full">
              <SiteHeader />
              <main id="icerik" className="flex-1 w-full">{children}</main>
              <Footer />
              <CookieBanner />
              <SiteAnalytics />

            </div>
            </SmoothScroll>
          </WizardProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
