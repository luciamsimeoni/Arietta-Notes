"use client";

import { useState } from "react";
import Link from "next/link";
import type { ArchiveMeta, ArchiveCategorie } from "@/lib/archives-types";
import { CATEGORIES } from "@/lib/archives-types";

interface Props {
  archives: ArchiveMeta[];
}

export default function ArchivesGrid({ archives }: Props) {
  const [filtre, setFiltre] = useState<ArchiveCategorie | null>(null);

  const visibles = filtre ? archives.filter((a) => a.categorie === filtre) : archives;

  return (
    <div>
      {/* Filtres */}
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-12">
        <button
          onClick={() => setFiltre(null)}
          className="text-[0.72rem] transition-colors"
          style={{
            color: filtre === null ? "#1c1a17" : "#8a7e72",
            background: "none",
            border: "none",
            borderBottom: filtre === null ? "1px solid #1c1a17" : "1px solid transparent",
            cursor: "pointer",
            padding: "0 0 2px 0",
            fontFamily: "var(--font-garamond), Georgia, serif",
          }}
        >
          Tout
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFiltre(cat)}
            className="text-[0.72rem] transition-colors"
            style={{
              color: filtre === cat ? "#1c1a17" : "#8a7e72",
              background: "none",
              border: "none",
              borderBottom: filtre === cat ? "1px solid #1c1a17" : "1px solid transparent",
              cursor: "pointer",
              padding: "0 0 2px 0",
              fontFamily: "var(--font-garamond), Georgia, serif",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grille */}
      {visibles.length === 0 ? (
        <p
          className="text-[0.75rem] tracking-[0.08em]"
          style={{ color: "#8a7e72" }}
        >
          Aucun document dans cette catégorie pour le moment.
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {visibles.map((archive) => (
            <li
              key={archive.id}
              style={{ borderTop: "1px solid #e8e0d8", paddingTop: "1.5rem", paddingBottom: "1.5rem" }}
            >
              <Link href={`/archives/${archive.id}`} style={{ textDecoration: "none", display: "block" }}>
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
                    <span
                      className="text-[0.6rem] tracking-[0.12em] uppercase shrink-0"
                      style={{ color: "#8a7e72" }}
                    >
                      {archive.date}
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-3">
                  <span
                    className="text-[0.6rem] tracking-[0.12em] uppercase"
                    style={{ color: "#b0a496" }}
                  >
                    {archive.categorie}
                  </span>
                  {archive.auteur && (
                    <>
                      <span style={{ color: "#d8cfc4", fontSize: "0.6rem" }}>·</span>
                      <span
                        className="text-[0.6rem] tracking-[0.08em]"
                        style={{ color: "#b0a496" }}
                      >
                        {archive.auteur}
                      </span>
                    </>
                  )}
                  {archive.institution && (
                    <>
                      <span style={{ color: "#d8cfc4", fontSize: "0.6rem" }}>·</span>
                      <span
                        className="text-[0.6rem] tracking-[0.08em]"
                        style={{ color: "#b0a496" }}
                      >
                        {archive.institution}
                      </span>
                    </>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
