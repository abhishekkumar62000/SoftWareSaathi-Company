import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Software Saathi — by TechSeva IT Solutions",
    short_name: "Software Saathi",
    description:
      "Custom Software, Mobile Apps, Web Platforms & AI Automation — A Subsidiary of TechSeva IT Solutions Company.",
    start_url: "/",
    display: "standalone",
    background_color: "#040712",
    theme_color: "#FF9933",
    icons: [
      {
        src: "/images/logo.webp",
        sizes: "192x192",
        type: "image/webp",
        purpose: "any",
      },
      {
        src: "/images/logo.webp",
        sizes: "512x512",
        type: "image/webp",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
