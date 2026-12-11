export const SITE_ORIGIN = "https://www.orvitasglobal.com";

// List only public pages that are intended to appear in search results.
export const PUBLIC_SEARCH_PATHS = [
    "/",
    "/about",
    "/contact",
    "/flights",
    "/destinations/uk",
    "/destinations/canada",
    "/destinations/australia",
    "/destinations/europe",
] as const;

type SearchPath = (typeof PUBLIC_SEARCH_PATHS)[number] | `/destinations/${string}`;

export function canonicalUrl(path: SearchPath): string {
    return `${SITE_ORIGIN}${path}`;
}
