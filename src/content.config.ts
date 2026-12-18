import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const image = z.object({ src: z.string(), srcset: z.string().default(""), sizes: z.string().default(""), alt: z.string().default("") });

/** Blog posts. One Markdown file per entry in src/content/posts/ (the file name is the URL: /post/<file>). */
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    /** Lower numbers come first in lists. */
    order: z.number(),
    /** Cover photo (also the card image). */
    image: image.partial().default({}),
    /** Shown on the cards in lists. */
    cardDate: z.string().default(""),
    /** Shown on the cards in lists. */
    cardCategory: z.string().default(""),
    excerpt: z.string().default(""),
    /** The image each list shows (lists use their own crops). */
    cards: z.record(z.string(), image.partial()).default({}),
    /** Entries listed at the bottom of the page: file names (empty = the next ones in order). */
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** Projects (work). One Markdown file per entry in src/content/projects/ (the file name is the URL: /project/<file>). */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** Lower numbers come first in lists. */
    order: z.number(),
    /** Service line. */
    service: z.string().default(""),
    /** Main photo (also the card image). */
    image: image.partial().default({}),
    /** Second photo. */
    image2: image.partial().default({}),
    excerpt: z.string().default(""),
    /** The image each list shows (lists use their own crops). */
    cards: z.record(z.string(), image.partial()).default({}),
    /** Entries listed at the bottom of the page: file names (empty = the next ones in order). */
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, projects };
