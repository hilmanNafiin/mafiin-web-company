import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

import { createMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
  title: "Kontak Kami",
  description:
    "Hubungi tim konsultan IT Mafiin Cloud untuk diskusi kebutuhan sistem ERP, Cloud VPS MafiinCloudHost, pembuatan website, aplikasi mobile, maupun layanan keamanan siber.",
  path: "/contact",
  keywords: ["Kontak Mafiin Cloud", "Konsultasi IT", "Support Mafiin Cloud"],
});

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Contact"
        description="Contact us if you have any questions or complaints you would like to ask or discuss about our services."
      />

      <Contact />
    </>
  );
};

export default ContactPage;
