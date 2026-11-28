"use client";

import { useMemo, useState, type ReactNode } from "react";

type Mode = "steel" | "classical";
type Tier = "stiff" | "flexible";
type Character = "bright" | "warm";

type TopWood = { name: string; tier: Tier; voice: string };
type BackSidesWood = { name: string; character: Character; voice: string };
type BodyShape = { name: string; note: string };
type ScaleLength = { name: string; inline: string; feel: string };
type FretboardRadius = { name: string; feel: string };
type Bracing = { name: string; voice: string };

const TOP_WOODS: TopWood[] = [
  {
    name: "Adirondack spruce",
    tier: "stiff",
    voice: "articulate with enormous headroom, and overtones that bloom under hard playing",
  },
  {
    name: "Sitka spruce",
    tier: "stiff",
    voice: "clear and all-purpose, with a touch more midrange warmth than Adirondack",
  },
  {
    name: "Bear claw Sitka",
    tier: "stiff",
    voice: "close to plain Sitka in stiffness, with a slightly more complex overtone shimmer from the figure",
  },
  {
    name: "Alaskan yellow cedar",
    tier: "stiff",
    voice: "focused and almost bell-like, taking time to fully open up",
  },
  {
    name: "Port Orford cedar",
    tier: "stiff",
    voice: "warmer and more immediately responsive than spruce, without the usual long cedar break-in",
  },
  {
    name: "Redwood",
    tier: "flexible",
    voice: "lush and warm at moderate volume, with a lower ceiling for headroom",
  },
  {
    name: "Mahogany",
    tier: "flexible",
    voice: "compressed and midrange-forward — an honest, direct kind of voice",
  },
];

const BACK_SIDES_WOODS: BackSidesWood[] = [
  {
    name: "Bocote",
    character: "bright",
    voice: "dark and authoritative, with complex overtones and a beautiful, medium-length sustain bloom",
  },
  {
    name: "Hawaiian koa",
    character: "warm",
    voice: "sweet and immediately musical, with a soft attack, round warm bass, and treble that chimes rather than glares",
  },
  {
    name: "Bolivian rosewood (Morado)",
    character: "bright",
    voice: "warm and complex, the closest legal alternative to Brazilian — loud, clear, and stable over time",
  },
  {
    name: "Indian rosewood",
    character: "bright",
    voice: "dark, dense, and richly overtone-laden, with a low end that stays clear under heavy playing",
  },
  {
    name: "Brazilian rosewood",
    character: "bright",
    voice: "the richest of the rosewoods, with an overtone stack that shimmers across the whole range",
  },
  {
    name: "Katalox",
    character: "bright",
    voice: "balanced and punchy, rosewood-adjacent without the sourcing complexity",
  },
  {
    name: "Crelicam ebony",
    character: "bright",
    voice: "bright and glassy, with a demanding character that rewards careful building",
  },
  {
    name: "Mahogany",
    character: "warm",
    voice: "honest and midrange-forward, harmonically generous without being busy",
  },
  {
    name: "Maple",
    character: "bright",
    voice: "bright and articulate, adding almost no color of their own — every note arrives exactly as picked",
  },
  {
    name: "Black walnut",
    character: "warm",
    voice: "warm and balanced, sitting tonally between mahogany and rosewood",
  },
  {
    name: "Cherry",
    character: "warm",
    voice: "light and bright, with a tone-color that mellows as the wood and finish age",
  },
];

const BODY_SHAPES: BodyShape[] = [
  {
    name: "Parlor",
    note: "the small body concentrates and focuses whatever character the woods bring — bracing choices have an outsized effect, and the response is quick, if not built for big bass",
  },
  {
    name: "00",
    note: "the body stays intimate but makes a touch more room for low end to develop than a parlor does",
  },
  {
    name: "000 / OM",
    note: "the balanced size lets the full voice of the wood pairing develop without favoring bass or treble",
  },
  {
    name: "Dreadnought",
    note: "the larger body is built for bass and volume, so the woods' character comes through at higher output, at some cost to fingerstyle nuance",
  },
];

const STEEL_SCALES: ScaleLength[] = [
  {
    name: "Short (24.9\")",
    inline: "short 24.9\" scale",
    feel: "slightly lower string tension and a slinkier feel under the left hand, with a marginally rounder low end",
  },
  {
    name: "Long (25.4\", Martin long scale)",
    inline: "long 25.4\" scale",
    feel: "higher string tension for the same pitch and gauge, adding definition and headroom at some cost to left-hand ease",
  },
];

const CLASSICAL_SCALES: ScaleLength[] = [
  {
    name: "650mm (standard)",
    inline: "standard 650mm scale",
    feel: "the full, traditional tension and spacing the nylon-string repertoire was written around",
  },
  {
    name: "640mm (short)",
    inline: "shorter 640mm scale",
    feel: "slightly reduced tension and reach — friendlier under smaller hands, with a marginally rounder voice",
  },
];

const FRETBOARD_RADII: FretboardRadius[] = [
  {
    name: "Vintage (12\")",
    feel: "a pronounced curve that feels great for cowboy chords and rhythm playing, but can fret out on hard bends",
  },
  {
    name: "Modern compound (16\"+)",
    feel: "flatter and faster under the hand, and far more forgiving of aggressive bends and lead lines",
  },
];

const STEEL_BRACING: Bracing[] = [
  {
    name: "Forward-shifted scalloped X",
    voice: "the X moved toward the soundhole and the braces scalloped after gluing — a freer lower bout, fuller bass from a thinner top, and more volume per gram of wood",
  },
  {
    name: "Standard X",
    voice: "the post-war baseline — even, controlled, and familiar, with more top stiffness held in reserve and a little less bass bloom",
  },
  {
    name: "Ladder",
    voice: "the old parlor-and-blues skeleton — dry, midrange-forward, and boxy in the most charming sense",
  },
  {
    name: "V bracing",
    voice: "a recent production-era design that stiffens the top along the string path — orderly, piano-like sustain and consistent intonation up the neck",
  },
];

const CLASSICAL_BRACING: Bracing[] = [
  {
    name: "Fan (traditional)",
    voice: "thin braces fanned across the lower bout — the traditional nylon-string system, letting the whole top breathe with warm, singing trebles",
  },
  {
    name: "Lattice (modern)",
    voice: "a light grid that lets the top go very thin — louder and more projecting than fan bracing, with a more immediate attack",
  },
];

function pairingOutcome(topTier: Tier, backCharacter: Character): string {
  if (topTier === "stiff" && backCharacter === "bright") {
    return "Maximum projection, brightness, and note separation.";
  }
  if (topTier === "stiff" && backCharacter === "warm") {
    return "Focused fundamental, warmer coloration, direct.";
  }
  if (topTier === "flexible" && backCharacter === "bright") {
    return "Warm and sensitive with good projection.";
  }
  return "Maximum warmth. Limited headroom.";
}

export function SoundExplorer() {
  const [mode, setMode] = useState<Mode>("steel");
  const [steelTop, setSteelTop] = useState(TOP_WOODS[0].name);
  const [steelBack, setSteelBack] = useState(BACK_SIDES_WOODS[0].name);
  const [classicalTop, setClassicalTop] = useState("Port Orford cedar");
  const [classicalBack, setClassicalBack] = useState("Indian rosewood");
  const [bodyName, setBodyName] = useState(BODY_SHAPES[2].name);
  const [steelScale, setSteelScale] = useState(STEEL_SCALES[1].name);
  const [classicalScale, setClassicalScale] = useState(CLASSICAL_SCALES[0].name);
  const [radiusName, setRadiusName] = useState(FRETBOARD_RADII[1].name);
  const [steelBracing, setSteelBracing] = useState(STEEL_BRACING[0].name);
  const [classicalBracing, setClassicalBracing] = useState(CLASSICAL_BRACING[0].name);

  const topName = mode === "steel" ? steelTop : classicalTop;
  const setTopName = mode === "steel" ? setSteelTop : setClassicalTop;
  const backName = mode === "steel" ? steelBack : classicalBack;
  const setBackName = mode === "steel" ? setSteelBack : setClassicalBack;
  const scales = mode === "steel" ? STEEL_SCALES : CLASSICAL_SCALES;
  const bracings = mode === "steel" ? STEEL_BRACING : CLASSICAL_BRACING;
  const scaleName = mode === "steel" ? steelScale : classicalScale;
  const setScaleName = mode === "steel" ? setSteelScale : setClassicalScale;
  const bracingName = mode === "steel" ? steelBracing : classicalBracing;
  const setBracingName = mode === "steel" ? setSteelBracing : setClassicalBracing;

  const description = useMemo(() => {
    const top = TOP_WOODS.find((w) => w.name === topName)!;
    const back = BACK_SIDES_WOODS.find((w) => w.name === backName)!;
    const scale = scales.find((s) => s.name === scaleName)!;
    const bracing = bracings.find((b) => b.name === bracingName)!;
    const outcome = pairingOutcome(top.tier, back.character);

    const opening = `${outcome} The ${top.name} top is ${top.voice}. The ${back.name} back and sides are ${back.voice}.`;

    if (mode === "classical") {
      return [
        opening,
        "Strung with nylon, those differences arrive as color and sustain more than raw punch — the classical body and flat fingerboard are fixed; they're part of what makes it a classical.",
        `At the ${scale.inline}, expect ${scale.feel}.`,
        `Under the top, ${bracing.name.toLowerCase().replace(/ \(.*\)$/, "")} bracing: ${bracing.voice}.`,
      ].join(" ");
    }

    const body = BODY_SHAPES.find((b) => b.name === bodyName)!;
    const radius = FRETBOARD_RADII.find((r) => r.name === radiusName)!;
    return [
      opening,
      `In a ${body.name}, ${body.note}.`,
      `At a ${scale.inline}, expect ${scale.feel}.`,
      `Under the top, ${bracing.name.toLowerCase()} bracing: ${bracing.voice}.`,
      `A ${radius.name.toLowerCase()} fretboard radius is a matter of feel, not tone — ${radius.feel}.`,
    ].join(" ");
  }, [mode, topName, backName, bodyName, scaleName, radiusName, bracingName, scales, bracings]);

  return (
    <div className="border border-bark-200 rounded-sm bg-bark-50 p-6 sm:p-8">
      {/* Steel / classical toggle */}
      <div className="flex items-center gap-0 mb-8 border border-bark-200 rounded-sm overflow-hidden w-fit">
        <ModeButton active={mode === "steel"} onClick={() => setMode("steel")}>
          Steel string
        </ModeButton>
        <ModeButton active={mode === "classical"} onClick={() => setMode("classical")}>
          Classical
        </ModeButton>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        <Field label="Top wood">
          <Select value={topName} onChange={setTopName} options={TOP_WOODS.map((w) => w.name)} />
        </Field>

        <Field label="Back & sides wood">
          <Select
            value={backName}
            onChange={setBackName}
            options={BACK_SIDES_WOODS.map((w) => w.name)}
          />
        </Field>

        {mode === "steel" ? (
          <Field label="Body shape & size">
            <Select
              value={bodyName}
              onChange={setBodyName}
              options={BODY_SHAPES.map((b) => b.name)}
            />
          </Field>
        ) : (
          <Fixed label="Body shape & size" value="Classical — the body is the tradition" />
        )}

        <Field label="Scale length">
          <Select value={scaleName} onChange={setScaleName} options={scales.map((s) => s.name)} />
        </Field>

        <Field label="Bracing">
          <Select
            value={bracingName}
            onChange={setBracingName}
            options={bracings.map((b) => b.name)}
          />
        </Field>

        {mode === "steel" ? (
          <Field label="Fretboard radius">
            <Select
              value={radiusName}
              onChange={setRadiusName}
              options={FRETBOARD_RADII.map((r) => r.name)}
            />
          </Field>
        ) : (
          <Fixed label="Fretboard radius" value="Flat — standard for nylon strings" />
        )}
      </div>

      <div className="border-t border-bark-200 pt-6">
        <div className="text-xs uppercase tracking-widest text-bark-500 mb-2">
          What it would sound like
        </div>
        <p className="font-serif text-lg text-bark-600 leading-relaxed lining-nums">
          {description}
        </p>
      </div>
    </div>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-4 py-2 text-sm uppercase tracking-widest transition-colors ${
        active ? "bg-bark-600 text-white" : "bg-white text-bark-500 hover:text-bark-600"
      }`}
    >
      {children}
    </button>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border border-bark-200 rounded-sm bg-white p-2 text-ink/90"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function Fixed({ label, value }: { label: string; value: string }) {
  return (
    <div className="block">
      <span className="block text-xs uppercase tracking-widest text-bark-500 mb-1">{label}</span>
      <div className="w-full border border-dashed border-bark-300 rounded-sm bg-bark-100/60 p-2 text-ink/60 italic">
        {value}
      </div>
    </div>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="block text-xs uppercase tracking-widest text-bark-500 mb-1">{label}</span>
      {children}
    </label>
  );
}
