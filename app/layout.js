import { Cairo, Tajawal } from "next/font/google";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import CartDrawer from "@/components/store/CartDrawer";
import QuickSearchModal from "@/components/store/QuickSearchModal";
import StoreProvider from "@/components/store/StoreProvider";
import RevealObserver from "@/components/ui/RevealObserver";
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

const TAB_TITLE = "أثر العود | ATHAR AL OUD";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TAB_TITLE,
    template: "%s | أثر العود",
  },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: SITE_NAME,
    title: TAB_TITLE,
    description: SITE_TAGLINE,
    url: "/",
    images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: TAB_TITLE,
    description: SITE_TAGLINE,
    images: ["/brand/og.png"],
  },
  icons: {
    icon: [
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/brand/icon-192.png",
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#722F37",
};

const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/icon-512.png`,
  sameAs: [FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL].filter(Boolean),
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={`${cairo.variable} ${tajawal.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('reveal-fallback')},4000);",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <StoreProvider>
          <RevealObserver />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organisationJsonLd).replace(/</g, "\\u003c"),
            }}
          />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:rounded-full focus:border focus:border-gold focus:bg-burgundy focus:px-5 focus:py-3 focus:font-bold focus:text-cream"
          >
            تخطَّ إلى المحتوى
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
          <CartDrawer />
          <QuickSearchModal />
        </StoreProvider>
      </body>
    </html>
  );
}
