"use client";

import { useTheme } from "./ThemeProvider";
import { AcidArtists, AcidCatalogue, AcidHome, AcidNights } from "./themes/AcidViews";
import { PhosphorArtistsView, PhosphorCatalogueView, PhosphorHome, PhosphorNightsView } from "./themes/PhosphorViews";

export function HomeView() {
  const { theme } = useTheme();
  if (theme === "phosphor") return <PhosphorHome />;
  return <AcidHome />;
}

export function CatalogueView({ query }: { query: string }) {
  const { theme } = useTheme();
  if (theme === "phosphor") return <PhosphorCatalogueView query={query} />;
  return <AcidCatalogue query={query} />;
}

export function ArtistsView() {
  const { theme } = useTheme();
  if (theme === "phosphor") return <PhosphorArtistsView />;
  return <AcidArtists />;
}

export function NightsView() {
  const { theme } = useTheme();
  if (theme === "phosphor") return <PhosphorNightsView />;
  return <AcidNights />;
}
