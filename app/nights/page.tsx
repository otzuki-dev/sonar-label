import type { Metadata } from "next";
import { NightsView } from "@/components/ThemeViews";

export const metadata: Metadata = {
  title: "Sonar Nights & Festival Radar",
  description:
    "Global SONAR transmissions: Berlin Kraftwerk Mainframe, Tokyo Contact Club, Amsterdam Loft Sound Lab, Paris, Tbilisi and London. Ticket states, capacities and waitlists.",
};

export default function NightsPage() {
  return <NightsView />;
}
