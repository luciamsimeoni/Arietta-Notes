"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { ArchiveCategorie, DossierMeta } from "@/lib/archives-types";
import type { Archive } from "@/lib/archives";
import { CATEGORIES } from "@/lib/archives-types";

interface Props {
  archives: Archive[];
  dossiers: DossierMeta[];
}

function normaliser(texte: string): string {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function archiveCorrespondRecherche(a: Archive, termes: string[]): boolean {
  const champs = [
    a.titre,
    a.nature,
    a.date,
    a.auteur,
    a.categorie,
    a.institution,
    a.credits,
    a.description,
    ...(a.motsCles ?? []),
  ]
    .filter(Boolean)
    .map((c) => normaliser(c as string))
    .join(" ");
  return termes.every((t) => champs.includes(t));
}

export default function ArchivesGrid({ archives, dossiers }: Props) {
  const [onglet, setOnglet] = useState<"documents" | "dossiers">("documents");
  const [filtre, setFiltre] = useState<ArchiveCategorie | null>(null);
  const [recherche, setRecherche] = useState("");

  const termes = normaliser(recherche)
    .split(/\s+/)
    .filter((t) => t.length > 0);

  const visibles = archives
    .filter((a) => !filtre || a.categorie === filtre)
    .filter((a) => termes.length === 0 || archiveCorrespondRecherche(a, termes));

  const btnOnglet = (actif: boolean) => ({
    background: "none",
    border: "none",
    borderBottom: actif ? "1px solid #1c1a17" : "1px solid transparent",
    color: actif ? "#1c1a17" : "#4a3f35",
    cursor: "pointer",
    fontFamily: "var(--font-garamond), Georgia, serif",
    fontSize: "0.82rem",
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
    padding: "0 0 3px 0",
  });

  const btnFiltre = (actif: boolean) => ({
    background: "none",
    border: "none",
    borderBottom: actif ? "1px solid #1c1a17" : "1px solid transparent",
    color: actif ? "#1c1a17" : "#4a3f35",
    cursor: "pointer",
    fontFamily: "var(--font-garamond), Georgia, serif",
    fontSize: "0.82rem",
    padding: "0 0 2px 0",
  });

  return (
    <div>
      {/* Recherche */}
      <div className="relative mb-8 max-w-[360px] mx-auto">
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", color: "#8a7e72" }}
        >
          <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1" />
          <line x1="9" y1="9" x2="13" y2="13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher dans les archives…"
          style={{
            width: "100%",
            background: "none",
            border: "none",
            borderBottom: "1px solid #d8d0c8",
            outline: "none",
            padding: "2px 20px 6px 20px",
            fontFamily: "var(--font-garamond), Georgia, serif",
            fontSize: "0.85rem",
            color: "#2a2420",
            letterSpacing: "0.01em",
          }}
        />
        {recherche && (
          <button
            onClick={() => setRecherche("")}
            style={{
              position: "absolute",
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#8a7e72",
              fontSize: "0.75rem",
              padding: "0 2px",
              lineHeight: 1,
            }}
            aria-label="Effacer la recherche"
          >
            ×
          </button>
        )}
      </div>

      {/* Onglets */}
      <div className="flex justify-center gap-8 mb-8">
        <button style={btnOnglet(onglet === "documents")} onClick={() => setOnglet("documents")}>
          Documents
        </button>
        <button style={btnOnglet(onglet === "dossiers")} onClick={() => setOnglet("dossiers")}>
          Dossiers
        </button>
      </div>

      {/* ── Vue Documents ── */}
      {onglet === "documents" && (
        <>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-10">
            <button style={btnFiltre(filtre === null)} onClick={() => setFiltre(null)}>
              Tout
            </button>
            {CATEGORIES.map((cat) => (
              <button key={cat} style={btnFiltre(filtre === cat)} onClick={() => setFiltre(cat)}>
                {cat}
              </button>
            ))}
          </div>

          {visibles.length === 0 ? (
            <p className="text-[0.75rem] text-center" style={{ color: "#8a7e72", fontFamily: "var(--font-garamond), Georgia, serif" }}>
              {termes.length > 0
                ? `Aucun résultat pour « ${recherche} ».`
                : "Aucun document dans cette catégorie pour le moment."}
            </p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {visibles.map((archive) => (
                <li key={archive.id} style={{ borderTop: "1px solid #e8e0d8", paddingTop: "1.2rem", paddingBottom: "1.2rem" }}>
                  <Link href={`/archives/${archive.id}`} style={{ textDecoration: "none", display: "block" }}>
                    <div className="flex items-start gap-4">
                      {archive.imagePrincipale && (
                        <div
                          style={{
                            flexShrink: 0,
                            width: 72,
                            height: 52,
                            backgroundColor: "#ede7df",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden",
                          }}
                        >
                          <Image
                            src={archive.imagePrincipale}
                            alt=""
                            width={72}
                            height={52}
                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                            unoptimized
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-6 mb-1">
                          <span
                            className="font-serif text-[1.05rem] leading-snug text-[#1c1a17]"
                            style={{ transition: "color 0.15s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#7a5c2e")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "#1c1a17")}
                          >
                            {archive.titre}
                          </span>
                          {archive.date && (
                            <span className="text-[0.6rem] tracking-[0.1em] uppercase shrink-0" style={{ color: "#6a5a4e" }}>
                              {archive.date}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0">
                          {archive.nature && (
                            <span className="text-[0.68rem]" style={{ color: "#6a5a4e", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                              {archive.nature}
                            </span>
                          )}
                          {archive.nature && (
                            <span style={{ color: "#c8bfb4", fontSize: "0.6rem" }}>·</span>
                          )}
                          <span className="text-[0.68rem]" style={{ color: "#6a5a4e", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                            {archive.categorie}
                          </span>
                          {archive.auteur && (
                            <>
                              <span style={{ color: "#c8bfb4", fontSize: "0.6rem" }}>·</span>
                              <span className="text-[0.68rem]" style={{ color: "#6a5a4e", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                                {archive.auteur}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {/* ── Vue Dossiers ── */}
      {onglet === "dossiers" && (
        <>
          {dossiers.length === 0 ? (
            <p className="text-[0.75rem] text-center" style={{ color: "#8a7e72", fontFamily: "var(--font-garamond), Georgia, serif" }}>
              Aucun dossier pour le moment.
            </p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {dossiers.map((dossier) => (
                <li key={dossier.slug} style={{ borderTop: "1px solid #e8e0d8", paddingTop: "1.2rem", paddingBottom: "1.2rem" }}>
                  <Link href={`/archives/dossiers/${dossier.slug}`} style={{ textDecoration: "none", display: "block" }}>
                    <div className="flex items-center gap-4">
                      {/* Vignette */}
                      {dossier.imagePrincipale && (
                        <div
                          style={{
                            flexShrink: 0,
                            width: 72,
                            height: 52,
                            backgroundColor: "#ede7df",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden",
                          }}
                        >
                          <Image
                            src={dossier.imagePrincipale}
                            alt=""
                            width={72}
                            height={52}
                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                            unoptimized
                          />
                        </div>
                      )}
                      {/* Texte */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-6 mb-1">
                          <span
                            className="font-serif text-[1.05rem] leading-snug text-[#1c1a17]"
                            style={{ transition: "color 0.15s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#7a5c2e")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "#1c1a17")}
                          >
                            {dossier.titre}
                          </span>
                          <span className="text-[0.6rem] tracking-[0.1em] shrink-0" style={{ color: "#6a5a4e", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                            {dossier.documents.length} document{dossier.documents.length !== 1 ? "s" : ""}
                          </span>
                        </div>
                        {dossier.description && (
                          <p className="text-[0.78rem] leading-relaxed mt-1" style={{ color: "#6a5a4e", fontFamily: "var(--font-garamond), Georgia, serif" }}>
                            {dossier.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
