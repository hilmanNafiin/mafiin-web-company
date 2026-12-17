import Breadcrumb from "@/components/Common/Breadcrumb";
import { serviceFeatures } from "@/components/Features/featuresData";
import serviceDetailData from "@/components/Services/serviceDetailData";
import { COMPANY_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type ServiceDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return serviceFeatures
    .filter((service) => Boolean(service.slug))
    .map((service) => ({
      slug: service.slug as string,
    }));
}

export function generateMetadata({
  params,
}: ServiceDetailPageProps): Metadata {
  const service = serviceFeatures.find((item) => item.slug === params.slug);
  const detail = serviceDetailData.find((item) => item.slug === params.slug);

  if (!service || !detail) {
    return createMetadata({
      title: "Layanan Tidak Ditemukan",
      description: "Halaman layanan yang Anda cari tidak tersedia.",
      path: "/services",
      noIndex: true,
    });
  }

  return createMetadata({
    title: `${service.title} - Layanan`,
    description: detail.tagline,
    path: `/services/${service.slug}`,
    keywords: [service.title, `Layanan ${service.title}`, `Jasa ${service.title}`],
  });
}

const ServiceDetailPage = ({ params }: ServiceDetailPageProps) => {
  const service = serviceFeatures.find((item) => item.slug === params.slug);
  const detail = serviceDetailData.find((item) => item.slug === params.slug);

  if (!service || !detail) {
    notFound();
  }

  const whatsappUrl = `https://api.whatsapp.com/send/?phone=6285718935040&text=${encodeURIComponent(
    `Halo, saya ingin konsultasi mengenai layanan ${service.title}`,
  )}&type=phone_number&app_absent=0`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: detail.overview,
        url: `${SITE_URL}/services/${service.slug}`,
        provider: {
          "@type": "Organization",
          name: COMPANY_NAME,
          url: SITE_URL,
        },
        areaServed: "ID",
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
            name: "Services",
            item: `${SITE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${SITE_URL}/services/${service.slug}`,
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
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <Breadcrumb pageName={service.title} description={detail.tagline} />

      <section className="py-16 md:py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {/* Main Detail Content */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-gray-200/70 bg-white p-8 shadow-one dark:border-gray-700/60 dark:bg-gray-800/80 sm:p-10">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl border-2 border-blue-200/20 bg-blue-500/10 text-blue-500 dark:border-blue-400/20 dark:bg-blue-400/15">
                    {service.icon}
                  </div>
                  <div>
                    <span className="mb-1 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      Layanan Mafiin Cloud
                    </span>
                    <h2 className="text-2xl font-bold text-black dark:text-white sm:text-3xl">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <div className="mb-8 border-b border-body-color/10 pb-8 dark:border-white/10">
                  <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg">
                    {detail.overview}
                  </p>
                </div>

                <div className="mb-8">
                  <h3 className="mb-5 text-xl font-bold text-black dark:text-white sm:text-2xl">
                    {detail.highlightsTitle}
                  </h3>
                  <ul className="space-y-3.5">
                    {detail.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start text-base font-medium text-dark dark:text-white/85"
                      >
                        <span className="mr-3 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl">
                    Output & Deliverables
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {detail.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start rounded-xl border border-gray-200/70 bg-gray-50/70 p-4 text-sm font-medium text-dark dark:border-gray-700/60 dark:bg-gray-900/50 dark:text-white/85"
                      >
                        <span className="mr-2.5 mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="mb-4 text-lg font-bold text-black dark:text-white">
                    Cocok Untuk
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {detail.useCases.map((useCase) => (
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
                    {detail.closingNote}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-primary/90"
                    >
                      Konsultasi via WhatsApp
                    </a>
                    <Link
                      href="/services"
                      className="inline-flex items-center justify-center rounded-sm border border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-primary transition duration-300 hover:bg-primary/5 dark:bg-transparent dark:hover:bg-primary/10"
                    >
                      Lihat Semua Layanan
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar: Other Services */}
            <aside className="lg:col-span-1">
              <div className="sticky top-28 rounded-2xl border border-gray-200/70 bg-white p-6 shadow-one dark:border-gray-700/60 dark:bg-gray-800/80">
                <h3 className="mb-5 border-b border-body-color/10 pb-3 text-lg font-bold text-black dark:border-white/10 dark:text-white">
                  Daftar Layanan
                </h3>
                <ul className="space-y-2">
                  {serviceFeatures.map((item) => {
                    const isActive = item.slug === service.slug;
                    return (
                      <li key={item.id}>
                        <Link
                          href={`/services/${item.slug}`}
                          className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition duration-200 ${
                            isActive
                              ? "bg-primary text-white"
                              : "text-dark hover:bg-primary/10 hover:text-primary dark:text-white/80 dark:hover:bg-primary/15 dark:hover:text-white"
                          }`}
                        >
                          <span>{item.title}</span>
                          <span>→</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetailPage;
