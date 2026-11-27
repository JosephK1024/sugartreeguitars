import type { ComponentProps, ReactNode } from "react";

/** Flatten a heading's children to plain text for id generation. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Shared MDX overrides for singleton pages, matching the hand-built styling. */
export const proseComponents = {
  hr: () => <hr className="border-bark-200 my-10" />,
};

/** Headings become anchored sections — used for the Build System deep dive. */
export const deepDiveComponents = {
  ...proseComponents,
  h2: (props: ComponentProps<"h2">) => (
    <h2
      id={slugify(textOf(props.children))}
      className="font-serif text-3xl text-bark-600 mt-16 mb-4 scroll-mt-24"
    >
      {props.children}
    </h2>
  ),
};
