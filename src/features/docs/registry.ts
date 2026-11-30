import type { ComponentType, LazyExoticComponent } from "react";
import { env } from "@/config/env";
import categories from "@/data/categories.json";
import docs from "@/data/docs.json";
import type { Category, Doc, Lang } from "@/types";

export const CATEGORIES = categories as Record<string, Category>;
export const DOCS = docs as Doc[];

/**
 * Documents written as React pages. A document in docs.json without `src`
 * must have an entry here:  "my-slug": lazy(() => import("./pages/MyPage"))
 */
export const REACT_PAGES: Record<string, LazyExoticComponent<ComponentType<{ lang: Lang }>>> = {};

export const findDoc = (slug?: string) => DOCS.find((d) => d.slug === slug);
export const categoryOf = (doc: Doc): Category => CATEGORIES[doc.category];

/** URL of a standalone page, opened in the given language. */
export const docUrl = (doc: Doc, lang: Lang) =>
  doc.src ? `${env.pagesBase}/${doc.src}/index.html${doc.sync?.langHash ? "#" + lang : ""}` : null;

export const matches = (doc: Doc, query: string, withSummary = false) => {
  const hay = doc.title.ar + doc.title.en + doc.slug + (withSummary ? doc.summary.ar + doc.summary.en : "");
  return hay.toLowerCase().includes(query.trim().toLowerCase());
};
