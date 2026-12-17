import Breadcrumb from "@/components/Common/Breadcrumb";
import productDetailData from "@/components/Products/productDetailData";
import { COMPANY_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProductDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return productDetailData.map((product) => ({
    slug: product.slug,
  }));
}

export function generateMetadata({
  params,
}: ProductDetailPageProps): Metadata {
  const product = productDetailData.find((item) => item.slug === params.slug);

  if (!product) {
    return createMetadata({
      title: "Produk Tidak Ditemukan",
      description: "Halaman produk yang Anda cari tidak tersedia.",
      path: "/products",
      noIndex: true,
    });
  }

  return createMetadata({
    title: `${product.title} - Produk`,
    description: product.tagline,
    path: `/products/${product.slug}`,
    keywords: [
      product.title,
      product.menuTitle,
      product.badge,
      `${product.menuTitle} Mafiin Cloud`,
    ],
  });
}

const ProductDetailPage = ({ params }: ProductDetailPageProps) => {
  const product = productDetailData.find((item) => item.slug === params.slug);

  if (!product) {
    notFound();
  }

  const whatsappUrl = `https://api.whatsapp.com/send/?phone=6285718935040&text=${encodeURIComponent(
    `Halo, saya ingin konsultasi mengenai produk ${product.title}`,
  )}&type=phone_number&app_absent=0`;

  const productSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: product.title,
        description: product.overview,
        url: product.ctaHref,
        applicationCategory: product.badge,
        operatingSystem: "Web",
        provider: {
          "@type": "Organization",
          name: COMPANY_NAME,
          url: SITE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: `${SITE_URL}/products`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.title,
            item: `${SITE_URL}/products/${product.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      />
      <Breadcrumb pageName={product.title} description={product.tagline} />

      <section className="py-16 md:py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {/* Main Detail Content */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-gray-200/70 bg-white p-8 shadow-one dark:border-gray-700/60 dark:bg-gray-800/80 sm:p-10">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl border border-blue-200/40 bg-blue-500/10 p-2.5 dark:border-blue-400/20 dark:bg-blue-400/10">
                    <Image
                      src={product.icon}
                      alt={product.title}
                      width={48}
                      height={48}
                      className={`h-11 w-11 object-contain ${
                        product.iconDark ? "dark:hidden" : ""
                      }`}
                    />
                    {product.iconDark && (
                      <Image
                        src={product.iconDark}
                        alt={product.title}
                        width={48}
                        height={48}
                        className="hidden h-11 w-11 object-contain dark:block"
                      />
                    )}
                  </div>
                  <div>
                    <span className="mb-1 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {product.badge}
                    </span>
                    <h2 className="text-2xl font-bold text-black dark:text-white sm:text-3xl">
                      {product.title}
                    </h2>
                  </div>
                </div>

                <div className="mb-8 border-b border-body-color/10 pb-8 dark:border-white/10">
                  <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg">
                    {product.overview}
                  </p>
                </div>

                <div className="mb-8">
                  <h3 className="mb-5 text-xl font-bold text-black dark:text-white sm:text-2xl">
                    {product.featuresTitle}
                  </h3>
                  <ul className="space-y-3.5">
                    {product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start text-base font-medium text-dark dark:text-white/85"
                      >
                        <span className="mr-3 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl">
                    Manfaat bagi Bisnis Anda
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {product.benefits.map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-start rounded-xl border border-gray-200/70 bg-gray-50/70 p-4 text-sm font-medium text-dark dark:border-gray-700/60 dark:bg-gray-900/50 dark:text-white/85"
                      >
                        <span className="mr-2.5 mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="mb-4 text-lg font-bold text-black dark:text-white">
                    Cocok Untuk
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {product.useCases.map((useCase) => (
                      <span
                        key={useCase}
                        className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/15"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-primary/10 p-6 sm:p-8">
                  <p className="mb-6 text-base font-medium leading-relaxed text-dark dark:text-white/90">
                    {product.closingNote}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={product.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-primary/90"
                    >
                      {product.ctaLabel}
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-sm border border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-primary transition duration-300 hover:bg-primary/5 dark:bg-transparent dark:hover:bg-primary/10"
                    >
                      Konsultasi via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar: Other Products */}
            <aside className="lg:col-span-1">
              <div className="sticky top-28 rounded-2xl border border-gray-200/70 bg-white p-6 shadow-one dark:border-gray-700/60 dark:bg-gray-800/80">
                <h3 className="mb-5 border-b border-body-color/10 pb-3 text-lg font-bold text-black dark:border-white/10 dark:text-white">
                  Daftar Produk
                </h3>
                <ul className="space-y-2">
                  {productDetailData.map((item) => {
                    const isActive = item.slug === product.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/products/${item.slug}`}
                          className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition duration-200 ${
                            isActive
                              ? "bg-primary text-white"
                              : "text-dark hover:bg-primary/10 hover:text-primary dark:text-white/80 dark:hover:bg-primary/15 dark:hover:text-white"
                          }`}
                        >
                          <span>{item.menuTitle}</span>
                          <span>→</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-6 border-t border-body-color/10 pt-5 dark:border-white/10">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>Lihat Semua Produk</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetailPage;
