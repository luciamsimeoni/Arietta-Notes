import Nav from "@/components/Nav";
import ArchivesGrid from "@/components/ArchivesGrid";
import { getAllArchives } from "@/lib/archives";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Archives — Arietta Confetteria",
  description: "Bibliothèque documentaire consacrée à l'histoire de la confiserie, de ses machines et de son industrialisation.",
  robots: { index: false, follow: false },
};

export default function ArchivesPage() {
  const archives = getAllArchives();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9f5f1" }}>
      <div className="max-w-[720px] mx-auto px-8">
        <Nav />

        <main>
          <header className="mb-14 max-w-[560px]">
            <h1 className="font-serif text-[2rem] leading-tight text-[#1c1a17] mb-6">
              Archives
            </h1>
            <p
              className="text-[0.85rem] leading-relaxed"
              style={{ color: "#4a3f35", fontFamily: "var(--font-garamond), Georgia, serif" }}
            >
              Une bibliothèque documentaire consacrée à l&apos;histoire de la confiserie, de ses machines et de son industrialisation. Les documents rassemblés ici — brevets, catalogues, plans, ouvrages — constituent les sources primaires et secondaires qui nourrissent les recherches en cours.
            </p>
          </header>

          <ArchivesGrid archives={archives} />
        </main>

        <footer className="mt-24 pb-10" />
      </div>
    </div>
  );
}
