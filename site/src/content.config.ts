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

export const collections = { travaux };
