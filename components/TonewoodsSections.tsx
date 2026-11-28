"use client";

import { useRef, useState, type ReactNode } from "react";

/* ————— Section content ————— */

const topWoods = [
  {
    name: "Adirondack spruce",
    role: "Primary top and bracing wood",
    note: "Stiffest of the spruces, highest strength-to-weight. Maximum headroom; rewards thinning.",
  },
  {
    name: "Sitka spruce",
    role: "Top wood option",
    note: "Stiffness somewhat below Adirondack but consistent and predictable. Reliable for dread and 000 voicings.",
  },
  {
    name: "Bear claw Sitka",
    role: "Top wood — figured",
    note: "Stiffness varies with the figure. Tap tuning every stage matters more here than on plain-grain stock.",
  },
  {
    name: "Alaskan yellow cedar",
    role: "Top wood option",
    note: "Pale, tight-grained, and stiff for its weight. Slower to “open up” than spruce, but rewards patience with a focused, almost bell-like clarity once played in.",
  },
  {
    name: "Port Orford cedar",
    role: "Top wood option — limited supply",
    note: "Rare and aromatic, with a stiffness-to-weight ratio that rivals Adirondack. Warmer and more immediately responsive than spruce. Used selectively.",
  },
  {
    name: "Redwood",
    role: "Soundboards and tone bars",
    note: "More flexible, lower density. Beautiful at moderate volume; pairs especially well with bocote.",
  },
  {
    name: "Mahogany",
    role: "Reference top and back/sides",
    note: "Flexible relative to stiffness, on the heavier side. Shows up in honest, midrange-forward voices.",
  },
];

const backSidesWoods = [
  {
    name: "Bocote",
    note: "Dark, complex, authoritative. Strong fundamental, complex overtones, beautiful sustain bloom. Best paired with Adirondack for articulation and clarity; a redwood top trades headroom for extraordinary warmth.",
  },
  {
    name: "Hawaiian koa",
    note: "Sweet, complex, warm, immediately musical. Soft attack — notes develop after pick contact. The 000 body is ideal: large enough to let the full voice develop, small enough to keep the midrange sweetness in focus.",
  },
  {
    name: "Bolivian rosewood (Morado)",
    note: "Warm, complex, the closest legal alternative to Brazilian. Our five-year reference dreadnought in this wood remains stable, loud, clear.",
  },
  {
    name: "Indian rosewood",
    note: "The standard rosewood since the export restrictions on Brazilian — dark, dense, richly overtone-laden, with a low end that stays clear under heavy playing.",
  },
  {
    name: "Brazilian rosewood",
    note: "The historic benchmark for complexity and sustain. Every board in the shop is certified pre-ban or otherwise legally documented, paperwork included. When one goes into a build, it's priced accordingly.",
  },
  {
    name: "Katalox",
    note: "Balanced, punchy, underrated — rosewood-adjacent character without the sourcing concerns.",
  },
  {
    name: "Crelicam ebony",
    note: "Bright and glassy. Demanding to work — reserved for builds where its character earns the difficulty.",
  },
  {
    name: "Mahogany",
    note: "Honest, midrange-forward, harmonically generous. The reference back-and-sides wood for measuring everything else against.",
  },
  {
    name: "Maple",
    note: "Bright, articulate, and honest — it doesn't add color so much as get out of the way. Every note arrives exactly as picked; strong in a mix.",
  },
  {
    name: "Black walnut",
    note: "Warm and balanced when well-quartered, sitting tonally between mahogany and rosewood. Handsome, understated grain.",
  },
  {
    name: "Cherry",
    note: "Light, bright, and ages beautifully — deepening from pale pink-brown toward amber over its first years in the sun.",
  },
];

const neckWoods = [
  {
    name: "Spanish cedar",
    role: "The SugarTree default",
    note: "Light, stable, and easy to carve to a comfortable profile. Paired with a carbon fiber reinforcement tube, it holds its set reliably across seasons.",
  },
  {
    name: "Mahogany",
    role: "The traditional choice",
    note: "Slightly heavier and stiffer than Spanish cedar, with a long track record in steel-string necks.",
  },
  {
    name: "Maple",
    role: "The rigid option",
    note: "Denser and stiffer still — for builds that call for maximum neck rigidity, at some cost in weight.",
  },
];

const fingerboardWoods = [
  {
    name: "Ebony",
    role: "Our default",
    note: "Dense, glassy-smooth under the fingers, and stable across humidity swings. Black or lightly streaked, depending on the board.",
  },
  {
    name: "Rosewood",
    role: "The classic alternative",
    note: "A more open pore structure than ebony, with a touch of natural give under the fingers.",
  },
  {
    name: "Osage orange",
    role: "The wild card",
    note: "Bright yellow-green when fresh, mellowing to warm amber-brown. Dense and hard — an unusual but excellent alternative to ebony.",
  },
];

const bodyShapes = [
  {
    name: "Parlor",
    note: "The small body concentrates and focuses whatever character the woods bring. Bracing choices have an outsized effect, and the response is quick — if not built for big bass.",
  },
  {
    name: "00",
    note: "Still intimate, but with a touch more room for the low end to develop than a parlor allows.",
  },
  {
    name: "000 / OM",
    note: "The balanced size. Lets the full voice of a wood pairing develop without favoring bass or treble.",
  },
  {
    name: "Dreadnought",
    note: "Built for bass and volume. The woods' character comes through at higher output, at some cost to fingerstyle nuance.",
  },
];

const bracingSystems = [
  {
    name: "Forward-shifted scalloped X",
    role: "The SugarTree standard",
    note: "The X intersection moved toward the soundhole, braces scalloped after gluing with tap tuning at every stage. A freer lower bout, fuller bass from a thinner top, more volume per gram of wood. It isn't new — it returns to pre-war practice that was abandoned for production efficiency, not acoustic reasons.",
  },
  {
    name: "Standard X",
    role: "The post-war baseline",
    note: "The X set further from the soundhole, braces left fuller. Even, controlled, familiar — the sound most modern flat-tops are measured against. More top stiffness held in reserve; a little less bass bloom.",
  },
  {
    name: "Ladder",
    role: "The old parlor voice",
    note: "Braces run straight across the top like rungs. Dry, midrange-forward, boxy in the most charming sense — the sound of early blues and parlor recordings. Less structural headroom, so it suits lighter strings and smaller bodies.",
  },
  {
    name: "Fan",
    role: "The classical system",
    note: "Thin braces fanned across the lower bout beneath nylon strings. Lets the whole top breathe — warm, singing trebles and a round, intimate bass. The right tension for nylon; it would fold under steel.",
  },
  {
    name: "V bracing",
    role: "A recent production-era design",
    note: "Two braces run in a V along the string path, stiffening the top where the strings pull and freeing it elsewhere. Orderly, piano-like sustain and consistent intonation up the neck. A genuinely interesting rethink — evidence that bracing orthodoxy still has room to move.",
  },
];

/* ————— Sections ————— */

type Section = {
  id: string;
  title: string;
  blurb: string;
  content: ReactNode;
};

const SECTIONS: Section[] = [
  {
    id: "top-woods",
    title: "Top Woods",
    blurb: "Ranked by stiffness-to-weight — the single biggest voice decision.",
    content: (
      <ol className="space-y-6">
        {topWoods.map((w, i) => (
          <li
            key={w.name}
            className="grid grid-cols-[3rem_1fr] gap-4 pb-6 border-b border-bark-200 last:border-0"
          >
            <div className="font-serif text-3xl text-bark-400">{i + 1}</div>
            <div>
              <div className="font-serif text-2xl text-bark-600">{w.name}</div>
              <div className="text-xs uppercase tracking-widest text-bark-500 mt-1">{w.role}</div>
              <p className="mt-2 text-ink/85 leading-relaxed">{w.note}</p>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    id: "back-sides",
    title: "Back & Sides",
    blurb: "The character the top plays against.",
    content: (
      <div className="space-y-6">
        <p className="text-ink/75">
          The shelf is stocked by ear. These are the voices we reach for when a build calls
          for them.
        </p>
        {backSidesWoods.map((w) => (
          <div key={w.name} className="pb-5 border-b border-bark-200 last:border-0">
            <h3 className="font-serif text-2xl text-bark-600 mb-1">{w.name}</h3>
            <p className="text-ink/85 leading-relaxed">{w.note}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "neck",
    title: "Neck",
    blurb: "Stability and carve — the neck is along for the ride, not driving the voice.",
    content: <CardGrid items={neckWoods} />,
  },
  {
    id: "fingerboard-bridge",
    title: "Fingerboard & Bridge",
    blurb: "The same woods serve both roles — dense, hard, stable under tension.",
    content: <CardGrid items={fingerboardWoods} />,
  },
  {
    id: "body-shapes",
    title: "Body Shapes",
    blurb: "How size and proportion shape what the woods can say.",
    content: (
      <div className="space-y-8">
        <div className="grid sm:grid-cols-2 gap-6">
          {bodyShapes.map((b) => (
            <div key={b.name} className="border border-bark-200 rounded-sm p-5 bg-bark-50">
              <div className="font-serif text-xl text-bark-600 mb-2">{b.name}</div>
              <p className="text-ink/80 leading-relaxed text-sm">{b.note}</p>
            </div>
          ))}
        </div>
        <p className="text-lg text-ink/85 leading-relaxed">
          <strong>The fret join matters as much as the outline.</strong> A 12-fret body join
          drives the bridge closer to the lower-bout center, where the top is most
          compliant: fuller bass, more complex bloom, vibrating area more evenly
          distributed on both sides of the bridge.
        </p>
      </div>
    ),
  },
  {
    id: "bracing",
    title: "Bracing",
    blurb: "The skeleton under the soundboard — X, ladder, fan, and the modern rethinks.",
    content: (
      <div className="space-y-8">
        <div className="space-y-6">
          {bracingSystems.map((b) => (
            <div key={b.name} className="pb-5 border-b border-bark-200 last:border-0">
              <h3 className="font-serif text-2xl text-bark-600">{b.name}</h3>
              <div className="text-xs uppercase tracking-widest text-bark-500 mt-1 mb-2">
                {b.role}
              </div>
              <p className="text-ink/85 leading-relaxed">{b.note}</p>
            </div>
          ))}
        </div>
        <p className="text-lg text-ink/85 leading-relaxed">
          <strong>Forward-shifted X bracing and a 12-fret join are acoustically
          aligned.</strong>{" "}
          Both point toward maximum lower-bout vibration. When we choose them together,
          we&rsquo;re stacking the deck on purpose.
        </p>
      </div>
    ),
  },
];

function CardGrid({ items }: { items: { name: string; role: string; note: string }[] }) {
  return (
    <div className="grid sm:grid-cols-3 gap-6">
      {items.map((w) => (
        <div key={w.name} className="border border-bark-200 rounded-sm p-5 bg-bark-50">
          <div className="font-serif text-xl text-bark-600">{w.name}</div>
          <div className="text-xs uppercase tracking-widest text-bark-500 mt-1 mb-2">{w.role}</div>
          <p className="text-ink/80 leading-relaxed text-sm">{w.note}</p>
        </div>
      ))}
    </div>
  );
}

/* ————— Pairing matrix (doubles as navigation) ————— */

function PairingMatrix({ onNavigate }: { onNavigate: (id: string) => void }) {
  const headerButton =
    "font-serif text-base sm:text-lg text-bark-600 underline decoration-bark-300 underline-offset-4 hover:decoration-bark-600 transition-colors";

  return (
    <div className="border border-bark-200 rounded-sm overflow-hidden text-sm sm:text-base">
      <div className="grid grid-cols-[6.5rem_1fr_1fr] sm:grid-cols-[9rem_1fr_1fr]">
        <div className="bg-bark-100 border-b border-r border-bark-200" />
        <div className="p-3 sm:p-4 bg-bark-100 border-b border-r border-bark-200 flex items-center justify-center text-center">
          <button type="button" onClick={() => onNavigate("back-sides")} className={headerButton}>
            Stiff back &amp; sides
          </button>
        </div>
        <div className="p-3 sm:p-4 bg-bark-100 border-b border-bark-200 flex items-center justify-center text-center">
          <button type="button" onClick={() => onNavigate("back-sides")} className={headerButton}>
            Warm back &amp; sides
          </button>
        </div>

        <div className="flex items-center justify-center p-3 sm:p-4 bg-bark-100 border-r border-bark-200 text-center">
          <button type="button" onClick={() => onNavigate("top-woods")} className={headerButton}>
            Stiff top
          </button>
        </div>
        <div className="p-4 bg-white border-r border-bark-200 text-ink/85 leading-relaxed">
          Maximum projection, brightness, and note separation.
        </div>
        <div className="p-4 bg-white text-ink/85 leading-relaxed">
          Focused fundamental, warmer coloration, direct.
        </div>

        <div className="flex items-center justify-center p-3 sm:p-4 bg-bark-100 border-r border-t border-bark-200 text-center">
          <button type="button" onClick={() => onNavigate("top-woods")} className={headerButton}>
            Flexible top
          </button>
        </div>
        <div className="p-4 bg-white border-r border-t border-bark-200 text-ink/85 leading-relaxed">
          Warm and sensitive with good projection.
        </div>
        <div className="p-4 bg-white border-t border-bark-200 text-ink/85 leading-relaxed">
          Maximum warmth. Limited headroom.
        </div>
      </div>
    </div>
  );
}

/* ————— The accordion ————— */

export function TonewoodsSections() {
  const [openId, setOpenId] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLElement | null>>({});

  function openSection(id: string) {
    setOpenId(id);
    requestAnimationFrame(() => {
      refs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function toggle(id: string) {
    if (openId === id) setOpenId(null);
    else openSection(id);
  }

  return (
    <div>
      {/* Pairing matrix as intro + navigation */}
      <section className="mb-16">
        <h2 className="font-serif text-3xl text-bark-600 mb-4">Tonal Pairing</h2>
        <p className="text-ink/75 mb-6 max-w-prose">
          Four interactions you can predict before the first cut. Everything below hangs
          off this grid &mdash; the headers jump to the woods behind each axis.
        </p>
        <PairingMatrix onNavigate={openSection} />
      </section>

      {/* Section accordion */}
      <div className="border-t border-bark-200">
        {SECTIONS.map((s) => {
          const open = openId === s.id;
          return (
            <section
              key={s.id}
              id={s.id}
              ref={(el) => {
                refs.current[s.id] = el;
              }}
              className="border-b border-bark-200 scroll-mt-24"
            >
              <button
                type="button"
                onClick={() => toggle(s.id)}
                aria-expanded={open}
                className="w-full flex items-baseline justify-between gap-4 py-6 text-left group"
              >
                <span>
                  <span className="font-serif text-3xl text-bark-600 group-hover:text-bark-400 transition-colors">
                    {s.title}
                  </span>
                  <span className="block text-ink/60 mt-1">{s.blurb}</span>
                </span>
                <span
                  aria-hidden
                  className={`font-serif text-3xl text-bark-400 transition-transform shrink-0 ${
                    open ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              {open && <div className="pb-10">{s.content}</div>}
            </section>
          );
        })}
      </div>
    </div>
  );
}
