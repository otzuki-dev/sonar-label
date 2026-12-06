import type { Metadata } from "next";
import { ArtistsView } from "@/components/ThemeViews";

export const metadata: Metadata = {
  title: "Artists in Residence",
  description:
    "The SONAR residency roster: KVALA, SØRN, NYXEN and OMNI-CORP SOUNDSYSTEM. Sound sculptors, percussion architects, neural audio designers and quadraphonic live units.",
};

export default function ArtistsPage() {
  return <ArtistsView />;
}
