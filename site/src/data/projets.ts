import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './site';

export type Projet = CollectionEntry<'travaux'>;

/** Tous les projets, triés par `ordre`. */
export async function getProjets() {
  return (await getCollection('travaux')).sort((a, b) => a.data.ordre - b.data.ordre);
}

/** Texte d'un projet dans la bonne langue (l'anglais reprend le français s'il manque). */
export function champ(p: Projet, lang: Lang) {
  const d = p.data;
  const en = lang === 'en';
  return {
    titre: (en && d.titre_en) || d.titre,
    categorie: (en && d.categorie_en) || d.categorie,
    alt: (en && d.alt_en) || d.alt,
    description: (en && d.description_en) || d.description,
  };
}

/** Code façon planche contact : FR 01A, FR 02A… */
export const code = (i: number) => `FR ${String(i + 1).padStart(2, '0')}A`;
