import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const reportCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/example-reports" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.string(),
    embed: z.string(),
    zip: z.string(),
    data: z.string(),
    priority: z.number(),
  }),
});

export const collections = {
  "example-reports": reportCollection,
};
