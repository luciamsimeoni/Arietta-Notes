import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ArchiveCategorie, ArchiveMeta, DossierMeta } from "./archives-types";

export type { ArchiveCategorie, ArchiveMeta, DossierMeta } from "./archives-types";
export { CATEGORIES } from "./archives-types";

const ARCHIVES_DIR = path.join(process.cwd(), "content/archives");
const DOCUMENTS_DIR = path.join(ARCHIVES_DIR, "documents");
const DOSSIERS_DIR = path.join(ARCHIVES_DIR, "dossiers");

export interface Archive extends ArchiveMeta {
  description: string;
}

export interface Dossier extends DossierMeta {
  contenu: string;
}

// ── Documents ────────────────────────────────────────────────────────────────

export function getAllArchives(inclureBrouillons = false): Archive[] {
  if (!fs.existsSync(DOCUMENTS_DIR)) return [];
  const files = fs.readdirSync(DOCUMENTS_DIR).filter((f) => f.endsWith(".md"));

  return files
    .map((filename) => {
      const id = filename.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(DOCUMENTS_DIR, filename), "utf-8");
      const { data, content } = matter(raw);
      return {
        id,
        titre: data.titre as string,
        nature: data.nature as string | undefined,
        date: data.date as string | undefined,
        auteur: data.auteur as string | undefined,
        categorie: data.categorie as ArchiveCategorie,
        institution: data.institution as string | undefined,
        cote: data.cote as string | undefined,
        lienSource: data.lienSource as string | undefined,
        credits: data.credits as string | undefined,
        conditions: data.conditions as string | undefined,
        motsCles: data.motsCles as string[] | undefined,
        imagePrincipale: data.imagePrincipale as string | undefined,
        reproductions: data.reproductions as string[] | undefined,
        essaisAssocies: data.essaisAssocies as string[] | undefined,
        dossiers: data.dossiers as string[] | undefined,
        brouillon: data.brouillon as boolean | undefined,
        description: content.trim(),
      };
    })
    .filter((a) => inclureBrouillons || !a.brouillon)
    .sort((a, b) => (a.date && b.date ? (a.date < b.date ? 1 : -1) : 0));
}

export function getArchiveById(id: string): Archive | null {
  const filePath = path.join(DOCUMENTS_DIR, `${id}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    id,
    titre: data.titre as string,
    nature: data.nature as string | undefined,
    date: data.date as string | undefined,
    auteur: data.auteur as string | undefined,
    categorie: data.categorie as ArchiveCategorie,
    institution: data.institution as string | undefined,
    cote: data.cote as string | undefined,
    lienSource: data.lienSource as string | undefined,
    credits: data.credits as string | undefined,
    conditions: data.conditions as string | undefined,
    motsCles: data.motsCles as string[] | undefined,
    imagePrincipale: data.imagePrincipale as string | undefined,
    reproductions: data.reproductions as string[] | undefined,
    essaisAssocies: data.essaisAssocies as string[] | undefined,
    dossiers: data.dossiers as string[] | undefined,
    brouillon: data.brouillon as boolean | undefined,
    description: content.trim(),
  };
}

// ── Lookups inverses (essai → archives / dossiers) ───────────────────────────

export function getArchivesForEssai(essaiSlug: string): ArchiveMeta[] {
  return getAllArchives().filter(
    (a) => a.essaisAssocies?.includes(essaiSlug)
  );
}

export function getDossiersForEssai(essaiSlug: string): DossierMeta[] {
  return getAllDossiers().filter(
    (d) => d.essaisAssocies?.includes(essaiSlug)
  );
}

// ── Dossiers ─────────────────────────────────────────────────────────────────

export function getAllDossiers(inclureBrouillons = false): DossierMeta[] {
  if (!fs.existsSync(DOSSIERS_DIR)) return [];
  const files = fs.readdirSync(DOSSIERS_DIR).filter((f) => f.endsWith(".md"));

  return files
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(DOSSIERS_DIR, filename), "utf-8");
      const { data } = matter(raw);
      return {
        slug,
        titre: data.titre as string,
        description: data.description as string | undefined,
        documents: (data.documents as string[] | undefined) ?? [],
        imagePrincipale: data.imagePrincipale as string | undefined,
        essaisAssocies: data.essaisAssocies as string[] | undefined,
        brouillon: data.brouillon as boolean | undefined,
      };
    })
    .filter((d) => inclureBrouillons || !d.brouillon);
}

export function getDossierBySlug(slug: string): Dossier | null {
  const filePath = path.join(DOSSIERS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    titre: data.titre as string,
    description: data.description as string | undefined,
    documents: (data.documents as string[] | undefined) ?? [],
    imagePrincipale: data.imagePrincipale as string | undefined,
    essaisAssocies: data.essaisAssocies as string[] | undefined,
    brouillon: data.brouillon as boolean | undefined,
    contenu: content.trim(),
  };
}
