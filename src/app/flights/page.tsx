import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site-seo";
import FlightsPage from "./FlightsPageClient";

const title = "Flights";
const description = "Search flights by departure airport, destination, and travel dates with OrvitasGlobal.";
const url = canonicalUrl("/flights");

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
};

export default FlightsPage;
