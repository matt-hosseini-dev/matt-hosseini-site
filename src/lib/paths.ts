export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public asset path (PDFs, images) with the GitHub Pages base path. */
export function asset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://matt-hosseini-dev.github.io/matt-hosseini-site";

export const resumeFiles = {
  en: "/resume/Matt-Hosseini-Resume-EN.pdf",
  de: "/resume/Matt-Hosseini-Lebenslauf-DE.pdf",
} as const;
