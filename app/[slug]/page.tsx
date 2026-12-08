import { notFound } from "next/navigation";
import { marked } from "marked";
import Link from "next/link";
import Nav from "@/components/Nav";
import Prose from "@/components/Prose";
import AudioPlayer from "@/components/AudioPlayer";
import { getAllEssais, getEssaiBySlug, formatDate } from "@/lib/essais";
import { getArchivesForEssai, getDossiersForEssai } from "@/lib/archives";
import ReadTracker from "@/components/ReadTracker";
import type { Metadata } from "next";

const ARCHIVES_PUBLIQUES = process.env.ARCHIVES_PUBLIQUES === "true";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const today = new Date().toISOString().slice(0, 10);
  return getAllEssais()
    .filter((e) => e.date <= today)
    .map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const essai = getEssaiBySlug(slug);
  if (!essai) return {};
  return {
    title: `${essai.title} · Arietta Confetteria`,
    description: essai.extrait,
    openGraph: {
      title: essai.title,
      description: essai.extrait,
      type: "article",
      publishedTime: essai.date,
      ...(essai.ogImage && { images: [{ url: essai.ogImage, width: 1200, height: 630 }] }),
    },
  };
}

export default async function EssaiPage({ params }: Props) {
  const { slug } = await params;
  const essai = getEssaiBySlug(slug);
  if (!essai) notFound();

  const today = new Date().toISOString().slice(0, 10);
  if (essai.date > today) notFound();

  const html = await marked(essai.content, { breaks: false });

  const archivesAssociees = ARCHIVES_PUBLIQUES ? getArchivesForEssai(slug) : [];
  const dossiersAssocies = ARCHIVES_PUBLIQUES ? getDossiersForEssai(slug) : [];
  const aDesArchives = archivesAssociees.length > 0 || dossiersAssocies.length > 0;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9f4ee" }}>
      <ReadTracker slug={essai.slug} />
      <div className="max-w-[720px] mx-auto px-8">
        <Nav />

        <article className="max-w-[580px]">
          <header className="mb-12">
            <div className="flex items-center gap-5 mb-7">
              <time className="text-[0.65rem] tracking-[0.14em] uppercase text-[#8a7e72]">
                {formatDate(essai.date)}
              </time>
              <span className="text-[#d8cfc4]">·</span>
              <span className="text-[0.65rem] tracking-[0.14em] uppercase text-[#8a7e72]">
                {essai.readingTime} de lecture
              </span>
              <span className="hidden sm:block">
                <AudioPlayer src={essai.audio} />
              </span>
            </div>

            <h1 className="font-serif text-[2.4rem] leading-[1.15] text-[#1c1a17] mb-6">
              {essai.title}
            </h1>

            <div className="sm:hidden mb-4">
              <AudioPlayer src={essai.audio} />
            </div>

            <div
              className="mt-8"
              style={{ width: "2.5rem", height: "1px", backgroundColor: "#9e7e52" }}
            />
          </header>

          <Prose html={html} />
        </article>

        {/* Archives associées — visible uniquement quand ARCHIVES_PUBLIQUES=true */}
        {aDesArchives && (
          <section className="max-w-[580px] mt-16 mb-0">
            <div style={{ borderTop: "1px solid #e8e0d8", paddingTop: "1.4rem" }}>
              <h2
                className="text-[0.6rem] tracking-[0.14em] uppercase mb-5"
                style={{ color: "#8a7e72" }}
              >
                Archives associées
              </h2>

              {dossiersAssocies.length > 0 && (
                <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: archivesAssociees.length > 0 ? "1rem" : 0 }}>
                  {dossiersAssocies.map((d) => (
                    <li key={d.slug} style={{ marginBottom: "0.6rem" }}>
                      <Link
                        href={`/archives/dossiers/${d.slug}`}
                        style={{ textDecoration: "none" }}
                      >
                        <span
                          className="font-serif text-[0.95rem] text-[#1c1a17]"
                          style={{ transition: "color 0.15s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#7a5c2e")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#1c1a17")}
                        >
                          {d.titre}
                        </span>
                        {d.description && (
                          <span
                            className="ml-2 text-[0.72rem]"
                            style={{ color: "#8a7e72", fontFamily: "var(--font-garamond), Georgia, serif" }}
                          >
                            — {d.description}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {archivesAssociees.length > 0 && (
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {archivesAssociees.map((a) => (
                    <li key={a.id} style={{ marginBottom: "0.5rem" }}>
                      <Link
                        href={`/archives/${a.id}`}
                        style={{ textDecoration: "none" }}
                      >
                        <span
                          className="font-serif text-[0.9rem] text-[#1c1a17]"
                          style={{ transition: "color 0.15s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#7a5c2e")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#1c1a17")}
                        >
                          {a.titre}
                        </span>
                        <span
                          className="ml-2 text-[0.62rem] tracking-[0.1em] uppercase"
                          style={{ color: "#b0a496" }}
                        >
                          {a.date}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}

        <footer className="mt-16 pb-12 border-t border-[#d8cfc4] pt-8">
          <Link
            href="/"
            className="text-[0.65rem] tracking-[0.14em] uppercase text-[#8a7e72] link-rose"
          >
            ← Toutes les notes
          </Link>
        </footer>
      </div>
    </div>
  );
}
