import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Un projet = un fichier .md dans src/content/travaux/.
// Remplacez `image` par une vraie photo (jpg/webp dans src/assets/travaux/) et passez `illustration` à false.
const travaux = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/travaux' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      titre_en: z.string().optional(),
      categorie: z.string(),
      categorie_en: z.string().optional(),
      ville: z.string(),
      image: image(),
      alt: z.string(),
      alt_en: z.string().optional(),
      description: z.string(),
      description_en: z.string().optional(),
      avant: image().optional(),
      apres: image().optional(),
      illustration: z.boolean().default(false),
      ordre: z.number(),
    }),
});

// Une personne de l'équipe = un fichier .md dans src/content/equipe/.
// `photo` (facultatif) : portrait vertical dans src/assets/equipe/. Sans photo, ses initiales s'affichent.
// Le texte sous les --- est la courte présentation en français ; `bio_en` pour l'anglais.
const equipe = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/equipe' }),
  schema: ({ image }) =>
    z.object({
      nom: z.string(),
      role: z.string(),
      role_en: z.string().optional(),
      bio_en: z.string().optional(),
      photo: image().optional(),
      ordre: z.number(),
    }),
});

export const collections = { travaux, equipe };
