
import { defineType, defineField } from "sanity";

export default defineType({
  name: "experience",
  title: "Experience",
  type: "document",

  fields: [
    defineField({
      name: "position",
      title: "Position",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "institution",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "laboratory",
      title: "Laboratory / Research Group",
      type: "string",
    }),
    defineField({
      name: "supervisor",
      type: "string",
    }),
    defineField({
      name: "location",
      type: "string",
    }),
    defineField({
      name: "startDate",
      type: "date",
    }),
    defineField({
      name: "current",
      title: "Currently Working Here",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "endDate",
      type: "date",
      hidden: ({ document }) => document?.current === true,
    }),
    defineField({
      name: "description",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "projects",
      title: "Associated Research Projects",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "research" }],
        },
      ],
    }),
    defineField({
      name: "logo",
      type: "image",
    }),
    defineField({
      name: "website",
      type: "url",
    }),
  ],

  preview: {
    select: {
      title: "position",
      subtitle: "institution",
      media: "logo",
    },
  },
});
