"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CatalogueView } from "@/components/ThemeViews";

function CatalogueContent() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  return <CatalogueView query={query} />;
}

export default function CataloguePage() {
  return (
    <Suspense fallback={null}>
      <CatalogueContent />
    </Suspense>
  );
}
