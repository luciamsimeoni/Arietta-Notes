"use client";

import { useState, useEffect, useCallback } from "react";

interface Props {
  images: string[];
  titre: string;
}

export default function ArchiveGalerie({ images, titre }: Props) {
  const [ouvert, setOuvert] = useState<number | null>(null);

  const fermer = useCallback(() => setOuvert(null), []);
  const precedent = useCallback(() =>
    setOuvert((i) => (i !== null ? (i - 1 + images.length) % images.length : null)), [images.length]);
  const suivant = useCallback(() =>
    setOuvert((i) => (i !== null ? (i + 1) % images.length : null)), [images.length]);

  useEffect(() => {
    if (ouvert === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
      if (e.key === "ArrowLeft") precedent();
      if (e.key === "ArrowRight") suivant();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [ouvert, fermer, precedent, suivant]);

  return (
    <>
      {/* Grille */}
      <div className={`grid gap-3 ${images.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setOuvert(i)}
            style={{
              background: "none",
              border: "1px solid #e8e0d8",
              padding: 0,
              cursor: "zoom-in",
              display: "block",
              width: "100%",
            }}
            aria-label={`Agrandir l'image ${i + 1}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${titre} — image ${i + 1}`}
              style={{ width: "100%", display: "block" }}
            />
          </button>
        ))}
      </div>
      <p className="mt-2 text-[0.62rem]" style={{ color: "#b0a496", fontFamily: "var(--font-garamond), Georgia, serif" }}>
        Cliquer sur une image pour l&apos;agrandir.
      </p>

      {/* Lightbox */}
      {ouvert !== null && (
        <div
          onClick={fermer}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(28, 26, 23, 0.92)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative", maxWidth: "90vw", maxHeight: "90vh" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[ouvert]}
              alt={`${titre} — image ${ouvert + 1}`}
              style={{
                maxWidth: "90vw",
                maxHeight: "90vh",
                display: "block",
                objectFit: "contain",
              }}
            />

            {/* Compteur */}
            <div
              style={{
                position: "absolute",
                bottom: "-1.8rem",
                left: "50%",
                transform: "translateX(-50%)",
                color: "#8a7e72",
                fontSize: "0.6rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontFamily: "var(--font-garamond), Georgia, serif",
                whiteSpace: "nowrap",
              }}
            >
              {ouvert + 1} / {images.length}
            </div>
          </div>

          {/* Fermer */}
          <button
            onClick={fermer}
            style={{
              position: "fixed",
              top: "1.5rem",
              right: "1.5rem",
              background: "none",
              border: "none",
              color: "#d8cfc4",
              fontSize: "1.2rem",
              cursor: "pointer",
              lineHeight: 1,
              padding: "4px 8px",
            }}
            aria-label="Fermer"
          >
            ×
          </button>

          {/* Navigation — uniquement si plusieurs images */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); precedent(); }}
                style={{
                  position: "fixed",
                  left: "1.5rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#d8cfc4",
                  fontSize: "1.4rem",
                  cursor: "pointer",
                  padding: "8px 12px",
                }}
                aria-label="Image précédente"
              >
                ‹
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); suivant(); }}
                style={{
                  position: "fixed",
                  right: "1.5rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#d8cfc4",
                  fontSize: "1.4rem",
                  cursor: "pointer",
                  padding: "8px 12px",
                }}
                aria-label="Image suivante"
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
