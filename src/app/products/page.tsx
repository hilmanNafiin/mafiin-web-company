import Breadcrumb from "@/components/Common/Breadcrumb";
import SectionTitle from "@/components/Common/SectionTitle";
import productDetailData from "@/components/Products/productDetailData";
import { COMPANY_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = createMetadata({
  title:
    "Products - ERP Kelola Semua Mudah, MafiinCloudHost VPS & Progress Cloud",
  description:
    "Produk unggulan Mafiin Cloud: Kelola Semua Mudah (sistem ERP terintegrasi), MafiinCloudHost (layanan Cloud VPS NVMe SSD), dan Progress Cloud (aplikasi manajemen task karyawan).",
  path: "/products",
  keywords: [
    "Kelola Semua Mudah",
    "Aplikasi ERP Indonesia",
    "MafiinCloudHost",
    "Sewa VPS Indonesia",
    "Cloud VPS NVMe SSD",
    "Progress Cloud",
    "Manajemen Task Karyawan",
    "Monitoring Kinerja Karyawan",
  ],
});

const productsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Produk Unggulan Mafiin Cloud",
  url: `${SITE_URL}/products`,
  itemListElement: productDetailData.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: product.title,
      description: product.shortDescription,
      url: product.ctaHref,
      applicationCategory: product.badge,
      provider: {
        "@type": "Organization",
        name: COMPANY_NAME,
      },
    },
  })),
};

const ProductsPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productsSchema),
        }}
      />
      <Breadcrumb
        pageName="Products"
        description="Produk unggulan Mafiin Cloud meliputi solusi ERP Kelola Semua Mudah, layanan Cloud VPS MafiinCloudHost, dan aplikasi manajemen task karyawan Progress Cloud."
      />

      <section className="pb-[120px] pt-16 md:pt-20 lg:pt-24">
        <div className="container">
          <SectionTitle
            title="Produk Unggulan"
            paragraph="Solusi produk siap pakai, manajemen produktivitas tim, dan infrastruktur cloud handal untuk mempercepat efisiensi bisnis Anda."
            center
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {productDetailData.map((product) => (
              <div
                key={product.slug}
                id={product.anchorId}
                className="scroll-mt-28 flex flex-col justify-between rounded-2xl border border-gray-200/70 bg-white p-8 shadow-one transition-all duration-300 hover:shadow-two dark:border-gray-700/60 dark:bg-gray-800/80"
              >
                <div>
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-blue-200/40 bg-blue-500/10 p-2 dark:border-blue-400/20 dark:bg-blue-400/10">
                      <Image
                        src={product.icon}
                        alt={product.title}
                        width={40}
                        height={40}
                        className={`h-10 w-10 object-contain ${
                          product.iconDark ? "dark:hidden" : ""
                        }`}
                      />
                      {product.iconDark && (
                        <Image
                          src={product.iconDark}
                          alt={product.title}
                          width={40}
                          height={40}
                          className="hidden h-10 w-10 object-contain dark:block"
                        />
                      )}
                    </div>
                    <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
                      {product.badge}
                    </span>
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-black dark:text-white">
                    {product.title}
                  </h3>
                  <p className="mb-6 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                    {product.shortDescription}
                  </p>
                  <ul className="mb-8 space-y-3">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start text-sm font-medium text-dark dark:text-white/80"
                      >
                        <span className="mr-3 mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={product.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-primary/90"
                  >
                    {product.ctaLabel}
                  </a>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors duration-300 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <span>Lihat Detail</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductsPage;
