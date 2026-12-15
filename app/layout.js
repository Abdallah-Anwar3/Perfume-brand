import { Cairo, Tajawal } from "next/font/google";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  TIKTOK_URL,
} from "@/lib/site";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

const shareTitle = `${SITE_NAME} | ${SITE_TAGLINE}`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: shareTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: SITE_NAME,
    title: shareTitle,
    description: SITE_TAGLINE,
    url: "/",
    // TODO(brand): replace with a dedicated 1200x630 branded image at /og.png
    images: [{ url: "/hero.webp", width: 1200, height: 1500, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: SITE_TAGLINE,
    images: ["/hero.webp"],
  },
  // TODO(brand): add a 180x180 PNG apple-touch-icon; iOS ignores SVG icons
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0F2E2A",
};

const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  sameAs: [FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brass focus:px-5 focus:py-3 focus:font-bold focus:text-deep"
        >
          تخطَّ إلى المحتوى
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
