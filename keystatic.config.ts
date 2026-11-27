import { config, collection, fields, singleton } from "@keystatic/core";

const isProd = !!process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG;

export default config({
  storage: isProd
    ? {
        kind: "github",
        repo: { owner: "JosephK1024", name: "sugartreeguitars" },
      }
    : { kind: "local" },

  ui: {
    brand: { name: "SugarTree Guitars" },
  },

  singletons: {
    about: singleton({
      label: "About",
      path: "content/pages/about",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        title: fields.text({ label: "Page title", defaultValue: "About the Builder" }),
        photo: fields.image({
          label: "Photo",
          directory: "public/images",
          publicPath: "/images",
          validation: { isRequired: false },
        }),
        photo_alt: fields.text({
          label: "Photo description",
          description: "Short description of the photo for screen readers.",
          validation: { isRequired: false },
        }),
        content: fields.mdx({
          label: "Page content",
          description: "Use --- for section dividers and ## for headings.",
        }),
      },
    }),

    philosophy: singleton({
      label: "Philosophy",
      path: "content/pages/philosophy",
      format: { contentField: "content" },
      schema: {
        title: fields.text({ label: "Page title", defaultValue: "Build Philosophy" }),
        intro: fields.text({
          label: "Intro",
          description: "Short line under the page title.",
          multiline: true,
          validation: { isRequired: false },
        }),
        photo: fields.image({
          label: "Photo",
          directory: "public/images",
          publicPath: "/images",
          validation: { isRequired: false },
        }),
        photo_alt: fields.text({
          label: "Photo description",
          validation: { isRequired: false },
        }),
        summary: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            body: fields.text({ label: "Body", multiline: true }),
          }),
          {
            label: "Philosophy summary",
            description: "The title + paragraph pairs shown in the grid at the top.",
            itemLabel: (props) => props.fields.title.value || "Principle",
          }
        ),
        build_system_heading: fields.text({
          label: "Deep-dive heading",
          defaultValue: "The Build System",
        }),
        build_system_intro: fields.text({
          label: "Deep-dive intro",
          multiline: true,
          validation: { isRequired: false },
        }),
        content: fields.mdx({
          label: "Deep-dive sections",
          description: "Each ## heading starts a new section of The Build System.",
        }),
      },
    }),

    giving: singleton({
      label: "Giving",
      path: "content/pages/giving",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        title: fields.text({ label: "Page title", defaultValue: "Give the Unheard a Voice." }),
        intro: fields.text({
          label: "Intro",
          description: "Large text under the page title.",
          multiline: true,
          validation: { isRequired: false },
        }),
        photo: fields.image({
          label: "Photo",
          directory: "public/images",
          publicPath: "/images",
          validation: { isRequired: false },
        }),
        photo_alt: fields.text({
          label: "Photo description",
          validation: { isRequired: false },
        }),
        content: fields.mdx({
          label: "Page content",
        }),
      },
    }),
  },

  collections: {
    builds: collection({
      label: "Guitars",
      slugField: "title",
      path: "content/builds/*",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        // ——— The essentials ———
        title: fields.slug({
          name: { label: "Title", description: "e.g. Hawaiian Koa 000 — 12 Fret" },
        }),
        status: fields.select({
          label: "Status",
          description: "Available + a price shows the buy button. Sold/In Progress hide it.",
          options: [
            { label: "In Progress", value: "in-progress" },
            { label: "Available", value: "available" },
            { label: "Sold", value: "sold" },
            { label: "Experimental", value: "experimental" },
            { label: "Given", value: "given" },
          ],
          defaultValue: "in-progress",
        }),
        price: fields.number({
          label: "Price (USD)",
          description: "Only shown when status is Available.",
          validation: { isRequired: false },
        }),
        published: fields.checkbox({
          label: "Published",
          description: "Uncheck to hide from the Guitars page.",
          defaultValue: true,
        }),
        photos: fields.array(
          fields.image({
            label: "Photo",
            directory: "public/images",
            publicPath: "/images",
          }),
          {
            label: "Photos",
            description: "First photo is the hero. Add more for the gallery.",
            itemLabel: () => "Photo",
          }
        ),
        summary: fields.text({
          label: "Summary",
          description: "One or two sentences shown on the build page hero.",
          multiline: true,
          validation: { isRequired: false },
        }),
        video_url: fields.url({
          label: "Video URL",
          description:
            "YouTube or Vimeo link, or a direct link to an .mp4 (S3, CloudFront) — shown as a player.",
          validation: { isRequired: false },
        }),

        // ——— Specifications (all optional — fill in what you know) ———
        body: fields.text({
          label: "Body shape",
          description: "e.g. 000, Parlor, Dreadnought",
          validation: { isRequired: false },
        }),
        top: fields.text({ label: "Top wood", validation: { isRequired: false } }),
        back_sides: fields.text({ label: "Back & sides", validation: { isRequired: false } }),
        neck: fields.text({ label: "Neck", validation: { isRequired: false } }),
        fretboard: fields.text({ label: "Fretboard", validation: { isRequired: false } }),
        bridge: fields.text({ label: "Bridge", validation: { isRequired: false } }),
        bracing: fields.text({ label: "Bracing", validation: { isRequired: false } }),
        scale: fields.text({ label: "Scale length", validation: { isRequired: false } }),
        frets_to_body: fields.number({
          label: "Frets to body join",
          validation: { isRequired: false },
        }),
        nut_width: fields.text({ label: "Nut width", validation: { isRequired: false } }),
        string_set: fields.text({ label: "String set", validation: { isRequired: false } }),
        glue: fields.text({ label: "Glue strategy", validation: { isRequired: false } }),
        construction: fields.text({
          label: "Construction method",
          validation: { isRequired: false },
        }),

        // ——— Housekeeping ———
        year: fields.number({ label: "Year", validation: { isRequired: false } }),
        serial: fields.text({ label: "Serial number", validation: { isRequired: false } }),
        experimental: fields.checkbox({
          label: "Experimental build",
          defaultValue: false,
        }),
        hero_caption: fields.text({
          label: "Hero image caption",
          validation: { isRequired: false },
        }),
        content: fields.mdx({
          label: "Build notes",
          description: "Use ## for section headings.",
        }),
      },
    }),

    articles: collection({
      label: "Notes",
      slugField: "title",
      path: "content/articles/*",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        title: fields.slug({
          name: { label: "Title" },
        }),
        date: fields.date({
          label: "Date",
          defaultValue: { kind: "today" },
        }),
        summary: fields.text({
          label: "Summary",
          description: "Shown on the Notes list page.",
          multiline: true,
          validation: { isRequired: false },
        }),
        photo: fields.image({
          label: "Photo",
          directory: "public/images",
          publicPath: "/images",
          validation: { isRequired: false },
        }),
        photo_caption: fields.text({
          label: "Photo caption",
          validation: { isRequired: false },
        }),
        published: fields.checkbox({
          label: "Published",
          description: "Uncheck to hide from the Notes page.",
          defaultValue: true,
        }),
        content: fields.mdx({
          label: "Article body",
          description: "Use ## for section headings.",
        }),
      },
    }),
  },
});
