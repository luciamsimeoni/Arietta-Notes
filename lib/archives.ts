import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ArchiveCategorie, ArchiveMeta } from "./archives-types";

export type { ArchiveCategorie, ArchiveMeta } from "./archives-types";
export { CATEGORIES } from "./archives-types";

const ARCHIVES_DIR = path.join(process.cwd(), "content/archives");

export interface Archive extends ArchiveMeta {
  description: string;
}

export function getAllArchives(): ArchiveMeta[] {
  if (!fs.existsSync(ARCHIVES_DIR)) return [];
  const files = fs.readdirSync(ARCHIVES_DIR).filter((f) => f.endsWith(".md"));

  return files
    .map((filename) => {
      const id = filename.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(ARCHIVES_DIR, filename), "utf-8");
      const { data } = matter(raw);
      return {
        id,
        titre: data.titre as string,
        date: data.date as string | undefined,
        auteur: data.auteur as string | undefined,
        categorie: data.categorie as ArchiveCategorie,
        institution: data.institution as string | undefined,
        cote: data.cote as string | undefined,
        lienSource: data.lienSource as string | undefined,
        credits: data.credits as string | undefined,
        conditions: data.conditions as string | undefined,
        essaisAssocies: data.essaisAssocies as string[] | undefined,
        reproductions: data.reproductions as string[] | undefined,
      };
    })
    .sort((a, b) => (a.date && b.date ? (a.date < b.date ? 1 : -1) : 0));
}

export function getArchiveById(id: string): Archive | null {
  const filePath = path.join(ARCHIVES_DIR, `${id}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    id,
    titre: data.titre as string,
    date: data.date as string | undefined,
    auteur: data.auteur as string | undefined,
    categorie: data.categorie as ArchiveCategorie,
    institution: data.institution as string | undefined,
    cote: data.cote as string | undefined,
    lienSource: data.lienSource as string | undefined,
    credits: data.credits as string | undefined,
    conditions: data.conditions as string | undefined,
    essaisAssocies: data.essaisAssocies as string[] | undefined,
    reproductions: data.reproductions as string[] | undefined,
    description: content.trim(),
  };
}
