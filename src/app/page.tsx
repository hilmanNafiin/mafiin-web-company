import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Blog from "@/components/Blog";
import Brands from "@/components/Brands";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Video from "@/components/Video";
import { createMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
  title: {
    absolute:
      "Mafiin Cloud | IT Konsultan, Solusi ERP, Cloud VPS & Layanan Digital",
  },
  description:
    "Mafiin Cloud (PT Mafiin Solusi Indonesia) menghadirkan layanan IT konsultan, sistem ERP Kelola Semua Mudah, layanan Cloud VPS MafiinCloudHost, serta pengembangan Website, APK, AI, Web3, Cyber Security, dan IoT.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Features />
      <Video />
      <Brands />
      {/* <AboutSectionOne /> */}
      {/* <AboutSectionTwo /> */}
      {/* <Testimonials />
      <Pricing />
      <Blog />
      <Contact /> */}
    </>
  );
}
