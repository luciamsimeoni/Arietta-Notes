export type ArchiveCategorie =
  | "Brevets et dessins techniques"
  | "Machines et équipements"
  | "Catalogues de constructeurs"
  | "Manufactures et usines"
  | "Ouvrages et publications"
  | "Conditionnement et emballages";

export const CATEGORIES: ArchiveCategorie[] = [
  "Brevets et dessins techniques",
  "Machines et équipements",
  "Catalogues de constructeurs",
  "Manufactures et usines",
  "Ouvrages et publications",
  "Conditionnement et emballages",
];

export interface ArchiveMeta {
  id: string;
  titre: string;
  date?: string;
  auteur?: string;
  categorie: ArchiveCategorie;
  institution?: string;
  cote?: string;
  lienSource?: string;
  credits?: string;
  conditions?: string;
  essaisAssocies?: string[];
  reproductions?: string[];
  dossiers?: string[];
  brouillon?: boolean;
}

export interface DossierMeta {
  slug: string;
  titre: string;
  description?: string;
  documents: string[];
  essaisAssocies?: string[];
  brouillon?: boolean;
}
