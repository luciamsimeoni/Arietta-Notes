export type ArchiveCategorie =
  | "Brevets et dessins techniques"
  | "Machines et équipements"
  | "Catalogues commerciaux"
  | "Manufactures et usines"
  | "Ouvrages et publications"
  | "Emballages et objets publicitaires";

export const CATEGORIES: ArchiveCategorie[] = [
  "Brevets et dessins techniques",
  "Machines et équipements",
  "Catalogues commerciaux",
  "Manufactures et usines",
  "Ouvrages et publications",
  "Emballages et objets publicitaires",
];

export interface ArchiveMeta {
  id: string;
  titre: string;
  nature?: string;
  date?: string;
  auteur?: string;
  categorie: ArchiveCategorie;
  motsCles?: string[];
  institution?: string;
  cote?: string;
  lienSource?: string;
  credits?: string;
  conditions?: string;
  essaisAssocies?: string[];
  imagePrincipale?: string;
  reproductions?: string[];
  dossiers?: string[];
  brouillon?: boolean;
}

export interface DossierMeta {
  slug: string;
  titre: string;
  description?: string;
  documents: string[];
  imagePrincipale?: string;
  essaisAssocies?: string[];
  brouillon?: boolean;
}
