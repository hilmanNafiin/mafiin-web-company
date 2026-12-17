import BlogDetailsPageData from "@/components/Blog/blogDetail";
import { createMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
  title: "Detail Solusi",
  description: "Detail solusi digital dan portofolio Mafiin Cloud.",
  path: "/blog-details",
  noIndex: true,
});

export default function BlogPage() {
  return <BlogDetailsPageData />;
}
