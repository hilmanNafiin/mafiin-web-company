import { Metadata } from "next";

export const SITE_URL = "https://mafiincloud.com";
export const SITE_NAME = "Mafiin Cloud";
export const COMPANY_NAME = "PT Mafiin Solusi Indonesia";
export const DEFAULT_OG_IMAGE = "/images/logo/MB.png";

export const DEFAULT_KEYWORDS = [
  "Mafiin Cloud",
  "PT Mafiin Solusi Indonesia",
  "IT Konsultan Indonesia",
  "ERP Indonesia",
  "Kelola Semua Mudah",
  "MafiinCloudHost",
  "Progress Cloud",
  "Manajemen Task Karyawan",
  "VPS Indonesia",
  "Cloud Hosting Indonesia",
  "Website Development",
  "Build APK Android",
  "IT Support 24/7",
  "Cyber Security Indonesia",
  "Artificial Intelligence",
  "Web3 Development",
  "Internet of Things",
  "Graphic Design",
];

type CreateMetadataOptions = {
  title?: Metadata["title"];
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: CreateMetadataOptions): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const resolvedTitle =
    typeof title === "string" ? `${title} | ${SITE_NAME}` : SITE_NAME;

  return {
    ...(title ? { title } : {}),
    description,
    keywords: Array.from(new Set([...DEFAULT_KEYWORDS, ...keywords])),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title:
        typeof title === "object" && title !== null && "absolute" in title
          ? title.absolute
          : resolvedTitle,
      description,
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
      title:
        typeof title === "object" && title !== null && "absolute" in title
          ? title.absolute
          : resolvedTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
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
}
