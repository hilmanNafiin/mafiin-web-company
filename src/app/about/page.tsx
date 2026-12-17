import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionThree from "@/components/About/AboutSectionThree";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";
import Partners from "@/components/Partners";

import { createMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
  title: "Tentang Kami",
  description:
    "Kenali Mafiin Cloud (PT Mafiin Solusi Indonesia), perusahaan IT konsultan dan partner transformasi digital terpercaya untuk sistem ERP, Cloud VPS, pengembangan aplikasi, dan keamanan siber.",
  path: "/about",
  keywords: ["Tentang Mafiin Cloud", "Profil PT Mafiin Solusi Indonesia"],
});

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="About Us"
        description="MafiinCloud adalah perusahaan IT konsultan yang
menyediakan solusi digital terintegrasi untuk membantu
bisnis berkembang di era teknologi modern. Kami
berfokus pada pengembangan sistem yang efisien,
scalable, dan sesuai dengan kebutuhan operasional
perusahaan.


Dengan menggabungkan teknologi terbaru dan
pendekatan berbasis kebutuhan klien, MafiinCloud hadir
sebagai partner strategis dalam transformasi digital mulai
dari perencanaan, pengembangan, hingga implementasi
sistem."
      />
      <AboutSectionOne />
      <AboutSectionTwo />
      <AboutSectionThree />
      <Partners />
    </>
  );
};

export default AboutPage;
