import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Photo } from "@/components/Photo";
import { getPage } from "@/lib/content";
import { proseComponents } from "@/components/mdx";

export function generateMetadata() {
  return { title: getPage("about")?.title ?? "About" };
}

export default function AboutPage() {
  const page = getPage("about");
  if (!page) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-serif text-5xl text-bark-600 mb-12">{page.title}</h1>

      {page.photo && (
        <Photo
          src={page.photo}
          alt={page.photo_alt ?? page.title}
          ratio="wide"
          className="mb-12"
          priority
          sizes="(min-width: 768px) 768px, 100vw"
        />
      )}

      <div className="prose prose-bark prose-lg max-w-none leading-relaxed">
        <MDXRemote source={page.content} components={proseComponents} />
      </div>
    </article>
  );
}
