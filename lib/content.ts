import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type BuildStatus =
  | "in-progress"
  | "available"
  | "sold"
  | "experimental"
  | "given";

export type BuildFrontmatter = {
  slug: string;
  title: string;
  body: string;
  status: BuildStatus;
  year?: number;
  serial?: string;
  top: string;
  back_sides: string;
  neck: string;
  fretboard: string;
  bridge: string;
  bracing?: string;
  scale?: string;
  frets_to_body?: number;
  nut_width?: string;
  string_set?: string;
  glue?: string;
  construction?: string;
  price?: number;
  currency?: string;
  experimental?: boolean;
  summary?: string;
  hero_caption?: string;
  photos?: string[];
  video_url?: string;
  published?: boolean;
};

export type ArticleFrontmatter = {
  slug: string;
  title: string;
  date: string;
  photo?: string;
  photo_caption?: string;
  summary?: string;
  published?: boolean;
};

export type Article = ArticleFrontmatter & { content: string };

export type Build = BuildFrontmatter & { content: string };

/**
 * Images live in a folder named after the entry: public/images/<slug>/<file>.
 * That is the layout Keystatic writes and reads, so hand-edited frontmatter
 * has to match it or the CMS can't resolve the asset.
 *
 * A full path (leading slash) is used as-is — for shared site photos that
 * don't belong to any one entry. A bare filename is treated as living in the
 * entry's own folder.
 */
function resolveImagePath(p: string | undefined, slug: string): string | undefined {
  if (!p) return undefined;
  return p.startsWith("/") ? p : `/images/${slug}/${p}`;
}

const BUILDS_DIR = path.join(process.cwd(), "content", "builds");

export function getAllBuilds(): Build[] {
  if (!fs.existsSync(BUILDS_DIR)) return [];
  const files = fs
    .readdirSync(BUILDS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const builds = files.map((file) => {
    const slug = file.replace(/\.(mdx|md)$/, "");
    const raw = fs.readFileSync(path.join(BUILDS_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const fm = data as Omit<BuildFrontmatter, "slug">;
    if (fm.photos) fm.photos = fm.photos.map((p) => resolveImagePath(p, slug)!);
    return { slug, content, ...fm } as Build;
  });

  return builds.filter((b) => b.published !== false).sort((a, b) => {
    const order: Record<BuildStatus, number> = {
      "in-progress": 0,
      available: 1,
      experimental: 2,
      sold: 3,
      given: 4,
    };
    return order[a.status] - order[b.status];
  });
}

export function getBuild(slug: string): Build | null {
  const all = getAllBuilds();
  return all.find((b) => b.slug === slug) ?? null;
}

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export function getAllArticles(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const articles = files.map((file) => {
    const slug = file.replace(/\.(mdx|md)$/, "");
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const fm = data as Omit<ArticleFrontmatter, "slug">;
    if (fm.photo) fm.photo = resolveImagePath(fm.photo, slug);
    return { slug, content, ...fm } as Article;
  });

  return articles.filter((a) => a.published !== false).sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | null {
  const all = getAllArticles();
  return all.find((a) => a.slug === slug) ?? null;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatPrice(price?: number, currency = "USD"): string | null {
  if (typeof price !== "number") return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export type PageFrontmatter = {
  title: string;
  intro?: string;
  photo?: string;
  photo_alt?: string;
  summary?: { title: string; body: string }[];
  build_system_heading?: string;
  build_system_intro?: string;
};

export type Page = PageFrontmatter & { content: string };

const PAGES_DIR = path.join(process.cwd(), "content", "pages");

/** Load a singleton page (about, philosophy, giving) edited through Keystatic. */
export function getPage(name: string): Page | null {
  const file = ["mdx", "md"]
    .map((ext) => path.join(PAGES_DIR, `${name}.${ext}`))
    .find((f) => fs.existsSync(f));
  if (!file) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf-8"));
  const fm = data as PageFrontmatter;
  if (fm.photo) fm.photo = resolveImagePath(fm.photo, `pages/${name}`);
  return { ...fm, content };
}
