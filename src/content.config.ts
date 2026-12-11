import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
				heroAnimation: z.string().optional(),
				heroAlt: z.string().optional(),
		}),
});

// Teoría de los módulos de certificación: src/content/certificaciones/<lang>/<cert>/<modulo>.mdx
const certificaciones = defineCollection({
	loader: glob({ base: './src/content/certificaciones', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		cert: z.string(),
		module: z.string(), // slug de la sección, p. ej. 'm1-platform'
		title: z.string(),
		minutes: z.number(),
		updated: z.coerce.date(),
	}),
});

export const collections = { blog, certificaciones };
