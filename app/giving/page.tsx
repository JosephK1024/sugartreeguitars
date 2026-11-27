import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Photo } from "@/components/Photo";
import { getPage } from "@/lib/content";
import { proseComponents } from "@/components/mdx";

export function generateMetadata() {
  return { title: getPage("giving")?.title ?? "The Giving Program" };
}

export default function GivingPage() {
  const page = getPage("giving");
  if (!page) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="font-serif text-5xl text-bark-600 mb-6">{page.title}</h1>
      {page.intro && (
        <p className="text-xl text-ink/85 leading-relaxed max-w-prose mb-12">{page.intro}</p>
      )}

      {page.photo && (
        <Photo
          src={page.photo}
          alt={page.photo_alt ?? page.title}
          ratio="wide"
          className="mb-16"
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
