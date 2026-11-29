import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const paths = ["", "/about", "/products", "/logistics", "/sustainability", "/careers", "/contact", "/legal"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path || "/"}`,
    lastModified: new Date("2026-11-27"),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
