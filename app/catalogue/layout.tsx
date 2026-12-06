import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Catalogue Dispatches",
  description:
    "The complete SONAR audio catalogue: vinyl, digital and cassette dispatches from KVALA, SØRN, NYXEN, VECTOR 9, HELIX LAB, PROTOCOL 404 and OMNI-CORP SOUNDSYSTEM.",
};

export default function CatalogueLayout({ children }: { children: ReactNode }) {
  return children;
}
