import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import TawkTo from "@/components/TawkTo";
import {
  COMPANY_NAME,
  DEFAULT_KEYWORDS,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import { Metadata } from "next";
import { Inter } from "next/font/google";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/index.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | IT Konsultan, Solusi ERP, Cloud VPS & Layanan Digital`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Mafiin Cloud (PT Mafiin Solusi Indonesia) adalah perusahaan IT konsultan penyedia solusi ERP (Kelola Semua Mudah), Cloud VPS (MafiinCloudHost), Website, Aplikasi Mobile, AI, Web3, Cyber Security, dan IoT.",
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: COMPANY_NAME, url: SITE_URL }],
  creator: COMPANY_NAME,
  publisher: COMPANY_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/images/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | IT Konsultan, Solusi ERP, Cloud VPS & Layanan Digital`,
    description:
      "Solusi digital terintegrasi dari PT Mafiin Solusi Indonesia: ERP (Kelola Semua Mudah), Cloud VPS (MafiinCloudHost), serta layanan pengembangan sistem dan keamanan siber.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 512,
        height: 512,
        alt: `${SITE_NAME} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | IT Konsultan, Solusi ERP, Cloud VPS & Layanan Digital`,
    description:
      "Solusi digital terintegrasi dari PT Mafiin Solusi Indonesia: ERP, Cloud VPS, Website, Mobile App, AI, Web3, Cyber Security, dan IoT.",
    images: [DEFAULT_OG_IMAGE],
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
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: COMPANY_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      sameAs: [
        "https://instagram.com/mafiincloud",
        "https://facebook.com/mafiincloud",
        "https://youtube.com/@mafiincloud",
        "https://tiktok.com/@mafiincloud",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+62-857-1893-5040",
        contactType: "customer service",
        availableLanguage: ["Indonesian", "English"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "id-ID",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="id">
      <body className={`bg-[#FCFCFC] dark:bg-black ${inter.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Providers>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
          <TawkTo />
        </Providers>
      </body>
    </html>
  );
}
