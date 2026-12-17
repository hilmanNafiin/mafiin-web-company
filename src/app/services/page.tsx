import Breadcrumb from "@/components/Common/Breadcrumb";
import SectionTitle from "@/components/Common/SectionTitle";
import SingleFeature from "@/components/Features/SingleFeature";
import { serviceFeatures } from "@/components/Features/featuresData";
import { COMPANY_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = createMetadata({
  title: "Services - Layanan IT & Solusi Digital",
  description:
    "Layanan IT dan solusi digital dari Mafiin Cloud: IT Support, Build Apk, Website Development, Graphic Design, Artificial Intelligence (AI), Web3, Cyber Security, dan Internet of Things (IoT).",
  path: "/services",
  keywords: [
    "Jasa IT Support",
    "Jasa Pembuatan Website",
    "Jasa Build APK Android",
    "Jasa Cyber Security",
    "Jasa AI & IoT",
  ],
});

const generalWorkflow = [
  {
    step: "01",
    title: "Konsultasi & Analisis",
    description:
      "Diskusi kebutuhan bisnis, pemetaan masalah teknis, serta penentuan target solusi yang paling efektif.",
  },
  {
    step: "02",
    title: "Perancangan Solusi",
    description:
      "Penyusunan arsitektur sistem, UI/UX, timeline pengerjaan, dan pemilihan teknologi yang tepat guna.",
  },
  {
    step: "03",
    title: "Eksekusi & Pengujian",
    description:
      "Implementasi terstruktur disertai uji fungsionalitas, performa, dan standar keamanan sebelum rilis.",
  },
  {
    step: "04",
    title: "Peluncuran & Dukungan",
    description:
      "Deployment ke lingkungan produksi lengkap dengan dokumentasi, pelatihan tim, dan maintenance berkelanjutan.",
  },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Layanan Mafiin Cloud",
  url: `${SITE_URL}/services`,
  itemListElement: serviceFeatures.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.paragraph,
      url: `${SITE_URL}/services/${service.slug}`,
      provider: {
        "@type": "Organization",
        name: COMPANY_NAME,
      },
    },
  })),
};

const ServicesPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema),
        }}
      />
      <Breadcrumb
        pageName="Services"
        description="Layanan teknologi informasi dan solusi digital terintegrasi dari Mafiin Cloud untuk mendukung transformasi, keamanan, dan pertumbuhan bisnis Anda."
      />

      <section className="py-16 md:py-20 lg:py-24">
        <div className="container">
          <SectionTitle
            title="Layanan Kami"
            paragraph="Pilih salah satu layanan di bawah ini untuk melihat cakupan teknis, output, dan detail implementasi secara lengkap."
            center
          />

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {serviceFeatures.map((service, index) => (
              <div
                key={service.id}
                id={service.slug}
                className="scroll-mt-28"
              >
                <SingleFeature
                  feature={service}
                  index={index}
                  href={`/services/${service.slug}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 pt-6 md:pb-24">
        <div className="container">
          <SectionTitle
            title="Alur Kerja Layanan"
            paragraph="Pendekatan terstandar Mafiin Cloud untuk memastikan setiap proyek berjalan transparan, tepat waktu, dan sesuai kebutuhan klien."
            center
          />

          <div className="mb-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {generalWorkflow.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-gray-200/70 bg-white p-6 shadow-one dark:border-gray-700/60 dark:bg-gray-800/80"
              >
                <span className="mb-3 inline-block font-mono text-sm font-bold text-primary">
                  {item.step}
                </span>
                <h3 className="mb-2 text-lg font-bold text-black dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-primary/10 p-8 text-center sm:p-12">
            <h3 className="mb-3 text-2xl font-bold text-black dark:text-white">
              Belum yakin layanan mana yang paling sesuai?
            </h3>
            <p className="mx-auto mb-6 max-w-2xl text-base text-body-color dark:text-body-color-dark">
              Ceritakan kebutuhan bisnis atau proyek teknologi Anda kepada tim
              konsultan Mafiin Cloud untuk mendapatkan rekomendasi solusi yang
              paling tepat.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://api.whatsapp.com/send/?phone=6285718935040&text=Halo,+saya+ingin+konsultasi+mengenai+layanan+Mafiin+Cloud&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm bg-primary px-7 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-primary/90"
              >
                Konsultasi via WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-sm border border-primary/30 bg-white px-7 py-3 text-sm font-semibold text-primary transition duration-300 hover:bg-primary/5 dark:bg-transparent dark:hover:bg-primary/10"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
