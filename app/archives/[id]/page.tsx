import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import { getAllArchives, getArchiveById } from "@/lib/archives";
import type { Metadata } from "next";
import { getAllEssais } from "@/lib/essais";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllArchives().map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const archive = getArchiveById(id);
  if (!archive) return {};
  return {
    title: `${archive.titre} — Archives Arietta`,
    robots: { index: false, follow: false },
  };
}

function Champ({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ borderTop: "1px solid #e8e0d8", paddingTop: "1.1rem", paddingBottom: "1.1rem" }}>
      <dt
        className="text-[0.58rem] tracking-[0.14em] uppercase mb-1"
        style={{ color: "#8a7e72" }}
      >
        {label}
      </dt>
      <dd
        className="text-[0.88rem] leading-relaxed"
        style={{ color: "#2a2420", fontFamily: "var(--font-garamond), Georgia, serif", margin: 0 }}
      >
        {children}
      </dd>
    </div>
  );
}

export default async function ArchivePage({ params }: Props) {
  const { id } = await params;
  const archive = getArchiveById(id);
  if (!archive) notFound();

  const today = new Date().toISOString().slice(0, 10);
  const essais = getAllEssais().filter((e) => e.date <= today);
  const essaisAssocies = archive.essaisAssocies
    ? essais.filter((e) => archive.essaisAssocies!.includes(e.slug))
    : [];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9f5f1" }}>
      <div className="max-w-[720px] mx-auto px-8">
        <Nav />

        <article className="max-w-[580px]">
          {/* En-tête */}
          <header className="mb-10">
            <div className="mb-4">
              <span
                className="text-[0.6rem] tracking-[0.14em] uppercase"
                style={{ color: "#8a7e72" }}
              >
                {archive.categorie}
              </span>
            </div>
            <h1 className="font-serif text-[1.9rem] leading-[1.2] text-[#1c1a17] mb-0">
              {archive.titre}
            </h1>
            {(archive.auteur || archive.date) && (
              <div className="flex items-baseline gap-3 mt-3">
                {archive.auteur && (
                  <span
                    className="text-[0.75rem] leading-none"
                    style={{ color: "#6a5a4e", fontFamily: "var(--font-garamond), Georgia, serif" }}
                  >
                    {archive.auteur}
                  </span>
                )}
                {archive.auteur && archive.date && (
                  <span style={{ color: "#d8cfc4", fontSize: "0.65rem" }}>·</span>
                )}
                {archive.date && (
                  <span
                    className="text-[0.6rem] tracking-[0.12em] uppercase"
                    style={{ color: "#8a7e72" }}
                  >
                    {archive.date}
                  </span>
                )}
              </div>
            )}
          </header>

          {/* Reproductions */}
          {archive.reproductions && archive.reproductions.length > 0 && (
            <div className="mb-10">
              <div
                className={`grid gap-3 ${archive.reproductions.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}
              >
                {archive.reproductions.map((src, i) => (
                  <a key={i} href={src} target="_blank" rel="noopener noreferrer" title="Agrandir">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`Reproduction ${i + 1} — ${archive.titre}`}
                      style={{
                        width: "100%",
                        display: "block",
                        border: "1px solid #e8e0d8",
                      }}
                    />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          {archive.description && (
            <div
              className="mb-10 text-[0.9rem] leading-relaxed"
              style={{ color: "#2a2420", fontFamily: "var(--font-garamond), Georgia, serif" }}
            >
              {archive.description.split("\n\n").map((para, i) => (
                <p key={i} style={{ marginBottom: "0.9em" }}>
                  {para}
                </p>
              ))}
            </div>
          )}

          {/* Fiche documentaire */}
          <dl>
            {archive.institution && (
              <Champ label="Institution de conservation">{archive.institution}</Champ>
            )}
            {archive.cote && (
              <Champ label="Cote / numéro d'inventaire">{archive.cote}</Champ>
            )}
            {archive.lienSource && (
              <Champ label="Source originale">
                <a
                  href={archive.lienSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-60 transition-opacity"
                  style={{ color: "#2a2420", textDecoration: "underline", textDecorationColor: "#d8cfc4", textUnderlineOffset: "3px" }}
                >
                  Consulter le document →
                </a>
              </Champ>
            )}
            {archive.credits && (
              <Champ label="Crédits">{archive.credits}</Champ>
            )}
            {archive.conditions && (
              <Champ label="Conditions de réutilisation">{archive.conditions}</Champ>
            )}
            {essaisAssocies.length > 0 && (
              <Champ label="Essais associés">
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {essaisAssocies.map((e) => (
                    <li key={e.slug}>
                      <Link
                        href={`/${e.slug}`}
                        className="hover:opacity-60 transition-opacity"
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
              </Champ>
            )}
          </dl>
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
