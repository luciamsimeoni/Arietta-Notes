import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import { getAllDossiers, getDossierBySlug, getArchiveById } from "@/lib/archives";
import { getAllEssais } from "@/lib/essais";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDossiers().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dossier = getDossierBySlug(slug);
  if (!dossier) return {};
  return {
    title: `${dossier.titre} · Archives Arietta`,
    robots: { index: false, follow: false },
  };
}

export default async function DossierPage({ params }: Props) {
  const { slug } = await params;
  const dossier = getDossierBySlug(slug);
  if (!dossier || dossier.brouillon) notFound();

  const documents = dossier.documents
    .map((id) => getArchiveById(id))
    .filter((d): d is NonNullable<typeof d> => d !== null && !d.brouillon);

  const today = new Date().toISOString().slice(0, 10);
  const essais = getAllEssais().filter((e) => e.date <= today);
  const essaisAssocies = dossier.essaisAssocies
    ? essais.filter((e) => dossier.essaisAssocies!.includes(e.slug))
    : [];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9f5f1" }}>
      <div className="max-w-[720px] mx-auto px-8">
        <Nav />

        <article className="max-w-[580px]">
          <header className="mb-10">
            <div className="mb-3">
              <span className="text-[0.6rem] tracking-[0.14em] uppercase" style={{ color: "#8a7e72" }}>
                Dossier
              </span>
            </div>
            <h1 className="font-serif text-[1.9rem] leading-[1.2] text-[#1c1a17] mb-0">
              {dossier.titre}
            </h1>
            {dossier.description && (
              <p
                className="mt-4 text-[0.9rem] leading-relaxed"
                style={{ color: "#4a3f35", fontFamily: "var(--font-garamond), Georgia, serif" }}
              >
                {dossier.description}
              </p>
            )}
          </header>

          {/* Contenu éditorial */}
          {dossier.contenu && (
            <div
              className="mb-10 text-[0.9rem] leading-relaxed"
              style={{ color: "#2a2420", fontFamily: "var(--font-garamond), Georgia, serif" }}
            >
              {dossier.contenu.split("\n\n").map((para, i) => (
                <p key={i} style={{ marginBottom: "0.9em" }}>{para}</p>
              ))}
            </div>
          )}

          {/* Documents du dossier */}
          <section className="mb-12">
            <h2
              className="text-[0.6rem] tracking-[0.14em] uppercase mb-6"
              style={{ color: "#8a7e72" }}
            >
              {documents.length} document{documents.length !== 1 ? "s" : ""}
            </h2>

            {documents.length === 0 ? (
              <p className="text-[0.78rem]" style={{ color: "#8a7e72", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                Aucun document disponible pour le moment.
              </p>
            ) : (
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {documents.map((doc) => (
                  <li key={doc.id} style={{ borderTop: "1px solid #e8e0d8", paddingTop: "1.2rem", paddingBottom: "1.2rem" }}>
                    <Link href={`/archives/${doc.id}`} style={{ textDecoration: "none", display: "block" }}>
                      <div className="flex items-baseline justify-between gap-6 mb-1">
                        <span
                          className="font-serif text-[1rem] leading-snug text-[#1c1a17]"
                          style={{ transition: "color 0.15s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#7a5c2e")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#1c1a17")}
                        >
                          {doc.titre}
                        </span>
                        {doc.date && (
                          <span className="text-[0.6rem] tracking-[0.1em] uppercase shrink-0" style={{ color: "#8a7e72" }}>
                            {doc.date}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-3">
                        <span className="text-[0.68rem]" style={{ color: "#b0a496", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                          {doc.categorie}
                        </span>
                        {doc.auteur && (
                          <>
                            <span style={{ color: "#d8cfc4", fontSize: "0.6rem" }}>·</span>
                            <span className="text-[0.68rem]" style={{ color: "#b0a496", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                              {doc.auteur}
                            </span>
                          </>
                        )}
                        {doc.institution && (
                          <>
                            <span style={{ color: "#d8cfc4", fontSize: "0.6rem" }}>·</span>
                            <span className="text-[0.68rem]" style={{ color: "#b0a496", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                              {doc.institution}
                            </span>
                          </>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Essais associés */}
          {essaisAssocies.length > 0 && (
            <section
              style={{ borderTop: "1px solid #e8e0d8", paddingTop: "1.4rem" }}
            >
              <h2 className="text-[0.6rem] tracking-[0.14em] uppercase mb-4" style={{ color: "#8a7e72" }}>
                Essais associés
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {essaisAssocies.map((e) => (
                  <li key={e.slug} style={{ marginBottom: "0.5rem" }}>
                    <Link
                      href={`/${e.slug}`}
                      className="font-serif text-[0.9rem]"
                      style={{
                        color: "#2a2420",
                        textDecoration: "underline",
                        textDecorationColor: "#d8cfc4",
                        textUnderlineOffset: "3px",
                      }}
                    >
                      {e.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <footer className="mt-20 pb-12 border-t border-[#d8cfc4] pt-8">
          <Link
            href="/archives"
            className="text-[0.65rem] tracking-[0.14em] uppercase text-[#8a7e72] hover:opacity-60 transition-opacity"
            style={{ textDecoration: "none" }}
          >
            ← Archives
          </Link>
        </footer>
      </div>
    </div>
  );
}
