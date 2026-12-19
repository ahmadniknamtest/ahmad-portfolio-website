import type { MetadataRoute } from "next";

const baseUrl = "https://ahmadniknam.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl
    }
  ];
}
