import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReleaseDetail from "@/components/ReleaseDetail";
import ReleaseCard from "@/components/ReleaseCard";
import { getRelease, releases } from "@/lib/data";
import styles from "./release.module.css";

export function generateStaticParams() {
  return releases.map((release) => ({ slug: release.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const release = getRelease(slug);
  if (!release) return { title: "Release not found" };
  return {
    title: `${release.title} — ${release.artist}`,
    description: release.description,
  };
}

export default async function ReleasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const release = getRelease(slug);
  if (!release) notFound();

  const seen = new Set<string>([release.slug]);
  const usedArtwork = new Set<string>([release.artwork]);
  const related = [...releases]
    .sort((a, b) => {
      const score = (item: typeof a) =>
        (item.genre === release.genre ? 2 : 0) +
        (item.artistSlugs.some((artist) => release.artistSlugs.includes(artist)) ? 1 : 0);
      return score(b) - score(a);
    })
    .filter((item) => {
      if (seen.has(item.slug) || usedArtwork.has(item.artwork)) return false;
      seen.add(item.slug);
      usedArtwork.add(item.artwork);
      return true;
    })
    .slice(0, 3);

  return (
    <>
      <div className={styles.top}>
        <div className="wrap">
          <ReleaseDetail release={release} />
        </div>
      </div>

      <section className="section section--panel" aria-labelledby="related-title">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">[ MATRIX // ADJACENT TRANSMISSIONS ]</p>
              <h2 id="related-title" className="h2">
                RELATED DISPATCHES
              </h2>
            </div>
            <Link href="/catalogue" className="textBtn">
              [ FULL CATALOGUE ]
            </Link>
          </div>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <ReleaseCard key={item.slug} release={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
