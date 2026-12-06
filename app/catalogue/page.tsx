import type { Metadata } from "next";
import { CatalogueView } from "@/components/ThemeViews";

export const metadata: Metadata = {
  title: "Catalogue Dispatches",
  description:
    "The complete SONAR audio catalogue: vinyl, digital and cassette dispatches from KVALA, SØRN, NYXEN, VECTOR 9, HELIX LAB, PROTOCOL 404 and OMNI-CORP SOUNDSYSTEM.",
};

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";

  return <CatalogueView query={query} />;
}
