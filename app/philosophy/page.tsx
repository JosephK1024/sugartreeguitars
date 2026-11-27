import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Photo } from "@/components/Photo";
import { getPage } from "@/lib/content";
import { deepDiveComponents } from "@/components/mdx";

export function generateMetadata() {
  return { title: getPage("philosophy")?.title ?? "Philosophy" };
}

export default function PhilosophyPage() {
  const page = getPage("philosophy");
  if (!page) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="font-serif text-5xl text-bark-600 mb-6">{page.title}</h1>
      {page.intro && <p className="text-lg text-ink/75 max-w-prose mb-12">{page.intro}</p>}

      {page.photo && (
        <Photo
          src={page.photo}
          alt={page.photo_alt ?? page.title}
          ratio="wide"
          className="mb-16"
          priority
          sizes="(min-width: 1024px) 896px, 100vw"
        />
      )}

      {page.summary && page.summary.length > 0 && (
        <div className="space-y-12">
          {page.summary.map((s) => (
            <section
              key={s.title}
              className="grid md:grid-cols-[1fr_2fr] gap-8 pb-12 border-b border-bark-200 last:border-0"
            >
              <h2 className="font-serif text-3xl text-bark-600">{s.title}</h2>
              <p className="text-ink/85 leading-relaxed text-lg">{s.body}</p>
            </section>
          ))}
        </div>
      )}

      {/* Deep dive */}
      <div className="mt-24">
        {page.build_system_heading && (
          <h2 className="font-serif text-4xl text-bark-600 mb-4">
            {page.build_system_heading}
          </h2>
        )}
        {page.build_system_intro && (
          <p className="text-lg text-ink/75 max-w-prose mb-8">{page.build_system_intro}</p>
        )}

        <div className="prose prose-bark prose-lg max-w-none leading-relaxed">
          <MDXRemote source={page.content} components={deepDiveComponents} />
        </div>
      </div>
    </article>
  );
}
