import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const post = z.object({ title: z.string(), description: z.string(), summary: z.string().optional() });
const collection = (name: string) =>
  defineCollection({ loader: glob({ base: `./src/content/${name}`, pattern: "**/*.{md,mdx}" }), schema: post });

export const collections = {
  blog: collection("blog"),
  guides: collection("guides"),
  news: collection("news"),
};
