import type { MetadataRoute } from "next";
import { books } from "@/content/books";

const baseUrl = "https://janiceeholliman.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/books", "/media", "/contact"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const bookRoutes = books.map((book) => ({
    url: `${baseUrl}/books/${book.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...bookRoutes];
}
