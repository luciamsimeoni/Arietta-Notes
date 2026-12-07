import Nav from "@/components/Nav";
import ArchivesGrid from "@/components/ArchivesGrid";
import NewsletterForm from "@/components/NewsletterForm";
import { getAllArchives, getAllDossiers } from "@/lib/archives";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Archives · Arietta Confetteria",
  description: "Bibliothèque documentaire consacrée à l'histoire de la confiserie, de ses machines et de son industrialisation.",
  robots: { index: false, follow: false },
};

export default function ArchivesPage() {
  const archives = getAllArchives();
  const dossiers = getAllDossiers();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9f5f1" }}>
      <div className="max-w-[720px] mx-auto px-8">
        <Nav />

        <main>
          <header className="mb-8 text-center">
            <h1
              className="font-serif text-[1.1rem] leading-tight text-[#8a7e72] mb-6 tracking-[0.18em] uppercase"
              style={{ fontWeight: 400 }}
            >
              Archives
            </h1>
            <p
              className="text-[1rem] leading-[1.65]"
              style={{ color: "#2a2420", fontFamily: "var(--font-garamond), Georgia, serif", textAlign: "justify", textAlignLast: "center" }}
            >
              Une bibliothèque documentaire consacrée à l&apos;histoire de la confiserie, de ses machines et de son industrialisation. Les brevets, catalogues, plans et ouvrages rassemblés ici constituent les sources primaires et secondaires sur lesquelles s&apos;appuient les recherches en cours.
            </p>
          </header>

          <ArchivesGrid archives={archives} dossiers={dossiers} />
        </main>

        <footer className="mt-24 pb-10">
          <NewsletterForm />
          <p className="text-[0.6rem] tracking-[0.12em] uppercase text-[#8a7e72] mt-8 text-center">© Lucia Simeoni, 2026</p>
        </footer>
      </div>
    </div>
  );
}
