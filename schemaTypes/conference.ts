
import { defineType, defineField } from "sanity";

export default defineType({
  name: "conference",
  title: "Conferences and Presentations",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Presentation Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "event",
      title: "Conference / Event Name",
      type: "string",
    }),
    defineField({
      name: "organizer",
      type: "string",
    }),
    defineField({
      name: "location",
      type: "string",
    }),
    defineField({
      name: "date",
      type: "date",
    }),
    defineField({
      name: "presentationType",
      title: "Presentation Type",
      type: "string",
      options: {
        list: [
          "Oral Presentation",
          "Poster Presentation",
          "Invited Talk",
          "Workshop",
          "Conference Participation",
        ],
      },
    }),
    defineField({
      name: "description",
      type: "text",
    }),
    defineField({
      name: "recognition",
      title: "Award / Recognition",
      type: "string",
    }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "poster",
      title: "Poster or Presentation PDF",
      type: "file",
      options: { accept: "application/pdf" },
    }),
    defineField({
      name: "relatedResearch",
      type: "reference",
      to: [{ type: "research" }],
    }),
    defineField({
      name: "url",
      title: "Event Website",
      type: "url",
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "event",
      media: "image",
    },
  },
});
