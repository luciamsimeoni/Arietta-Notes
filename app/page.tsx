import Nav from "@/components/Nav";
import EssaiCard from "@/components/EssaiCard";
import NewsletterForm from "@/components/NewsletterForm";
import { getAllEssais } from "@/lib/essais";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notes — Arietta Confetteria",
  description: "Toutes les notes d'Arietta Confetteria.",
};

export default function HomePage() {
  const today = new Date().toISOString().slice(0, 10);
  const essais = getAllEssais().filter((e) => e.date <= today);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9f5f1" }}>
      <div className="max-w-[720px] mx-auto px-8">
        <Nav />

        <main>
          <h2 className="font-serif font-bold text-[1rem] tracking-[0.08em] text-[#1c1a17] mb-6">Notes</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {essais.map((essai) => (
              <EssaiCard key={essai.slug} essai={essai} />
            ))}
          </ul>
        </main>

        <footer className="mt-24 pb-10">
          <NewsletterForm />
          <p className="text-[0.6rem] tracking-[0.12em] uppercase text-[#8a7e72] mt-8 text-center">© Lucia Simeoni, 2026</p>
        </footer>
      </div>
    </div>
  );
}
