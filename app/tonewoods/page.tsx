import { Photo } from "@/components/Photo";
import { TonewoodsSections } from "@/components/TonewoodsSections";
import { SoundExplorer } from "@/components/SoundExplorer";

export const metadata = {
  title: "Tonewoods",
  description:
    "How SugarTree selects and pairs tonewoods. Stiffness, density, character, and the woods we keep on hand.",
};

export default function TonewoodsPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="font-serif text-5xl text-bark-600 mb-6">Tonewoods</h1>
      <p className="text-lg text-ink/75 max-w-prose mb-12">
        How we select and pair the woods that make a guitar a voice. Tap tone first.
        Visual character second.
      </p>

      <Photo
        src="/images/wood-drying.jpeg"
        alt="Tonewood plates curing on the drying rack."
        ratio="wide"
        className="mb-12"
        priority
        sizes="(min-width: 1024px) 896px, 100vw"
      />

      {/* Selection philosophy — condensed */}
      <section className="mb-16">
        <p className="text-lg text-ink/85 leading-relaxed max-w-prose">
          Every tonewood gets tap-tuned and flex-tested before visual evaluation.
          Consistent grain and density beat dramatic figure; plates that fail the tap
          test are rejected regardless of how they photograph. The criterion is always
          the same &mdash; what does this piece of wood actually sound like, and how
          predictably will it age?
        </p>
      </section>

      {/* Pairing matrix + section accordion */}
      <TonewoodsSections />

      {/* Sound Explorer */}
      <section className="mt-20 mb-20">
        <h2 className="font-serif text-3xl text-bark-600 mb-4">Sound Explorer</h2>
        <p className="text-ink/75 mb-8 max-w-prose">
          Pick a combination and we&rsquo;ll describe the guitar it would make. This is
          how we think when we voice a build &mdash; a listening aid, not an order form.
          Each year&rsquo;s guitars are built from our own selections; when one speaks
          to you, it&rsquo;s already been voiced.
        </p>
        <SoundExplorer />
      </section>

      <p className="font-serif text-xl text-bark-600 italic max-w-prose">
        The wood was never the constraint. The willingness to listen to it was.
      </p>
    </article>
  );
}
