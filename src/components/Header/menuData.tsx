import { serviceFeatures } from "@/components/Features/featuresData";
import productDetailData from "@/components/Products/productDetailData";
import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "About",
    path: "/about",
    newTab: false,
  },
  {
    id: 3,
    title: "Products",
    path: "/products",
    newTab: false,
    submenu: productDetailData.map((product, index) => ({
      id: 31 + index,
      title: product.menuTitle,
      path: `/products/${product.slug}`,
      newTab: false,
    })),
  },
  {
    id: 4,
    title: "Services",
    path: "/services",
    newTab: false,
    submenu: serviceFeatures.map((service) => ({
      id: 40 + service.id,
      title: service.title,
      path: `/services/${service.slug}`,
      newTab: false,
    })),
  },
  {
    id: 5,
    title: "Support",
    path: "https://api.whatsapp.com/send/?phone=6285718935040&text=Halo,+saya+ingin+menghubungi+Anda&type=phone_number&app_absent=0",
    newTab: true,
  },
  // {
  //   id: 4,
  //   title: "Pages",
  //   newTab: false,
  //   submenu: [
  //     {
  //       id: 41,
  //       title: "About Page",
  //       path: "/about",
  //       newTab: false,
  //     },
  //     {
  //       id: 42,
  //       title: "Contact Page",
  //       path: "/contact",
  //       newTab: false,
  //     },
  //     {
  //       id: 43,
  //       title: "Blog Grid Page",
  //       path: "/blog",
  //       newTab: false,
  //     },
  //     {
  //       id: 44,
  //       title: "Blog Sidebar Page",
  //       path: "/blog-sidebar",
  //       newTab: false,
  //     },
  //     {
  //       id: 45,
  //       title: "Blog Details Page",
  //       path: "/blog-details",
  //       newTab: false,
  //     },
  //     {
  //       id: 46,
  //       title: "Sign In Page",
  //       path: "/signin",
  //       newTab: false,
  //     },
  //     {
  //       id: 47,
  //       title: "Sign Up Page",
  //       path: "/signup",
  //       newTab: false,
  //     },
  //     {
  //       id: 48,
  //       title: "Error Page",
  //       path: "/error",
  //       newTab: false,
  //     },
  //   ],
  // },
];
export default menuData;
