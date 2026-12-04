
import { defineType, defineField } from "sanity";

export default defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "alt",
      title: "Alternative Text",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Laboratory", value: "laboratory" },
          { title: "Microscopy", value: "microscopy" },
          { title: "Conferences", value: "conference" },
          { title: "Scientific Visualization", value: "visualization" },
          { title: "Academic Journey", value: "journey" },
          { title: "Other", value: "other" },
        ],
      },
    }),

    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 3,
    }),

    defineField({
      name: "date",
      title: "Date",
      type: "date",
    }),

    defineField({
      name: "location",
      title: "Location",
      type: "string",
    }),

    defineField({
      name: "credit",
      title: "Photographer or Image Credit",
      type: "string",
    }),

    defineField({
      name: "relatedResearch",
      title: "Related Research Project",
      type: "reference",
      to: [{ type: "research" }],
    }),

    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      initialValue: 100,
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "image",
    },
  },
});
