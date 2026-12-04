
import { defineType, defineField } from "sanity";

export default defineType({
  name: "publication",
  title: "Publications",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Publication Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "authors",
      title: "Authors",
      type: "array",
      of: [{ type: "string" }],
    }),

    defineField({
      name: "journal",
      title: "Journal or Conference",
      type: "string",
    }),

    defineField({
      name: "year",
      title: "Publication Year",
      type: "number",
      validation: (Rule) => Rule.integer().min(1900),
    }),

    defineField({
      name: "doi",
      title: "DOI",
      type: "string",
    }),

    defineField({
      name: "url",
      title: "Publication Link",
      type: "url",
    }),

    defineField({
      name: "abstract",
      title: "Abstract",
      type: "text",
    }),

    defineField({
      name: "status",
      title: "Publication Status",
      type: "string",
      initialValue: "published",

      options: {
        list: [
          { title: "Published", value: "published" },
          { title: "Accepted", value: "accepted" },
          { title: "Under Review", value: "review" },
          { title: "Preprint", value: "preprint" },
        ],
      },
    }),

    defineField({
      name: "thumbnail",
      title: "Graphical Abstract",
      type: "image",
      options: { hotspot: true },
    }),

    defineField({
      name: "pdf",
      title: "Publicly Shareable PDF",
      type: "file",
      options: {
        accept: "application/pdf",
      },
    }),

    defineField({
      name: "featured",
      title: "Featured Publication",
      type: "boolean",
      initialValue: false,
    }),
  ],
});
