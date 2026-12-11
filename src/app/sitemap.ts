import type { MetadataRoute } from "next";
import { canonicalUrl, PUBLIC_SEARCH_PATHS } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
    return PUBLIC_SEARCH_PATHS.map((path) => ({ url: canonicalUrl(path) }));
}
