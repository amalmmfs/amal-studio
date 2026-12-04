
import { defineType, defineField } from "sanity";

export default defineType({
  name: "education",
  title: "Education",
  type: "document",

  fields: [
    defineField({
      name: "institution",
      title: "Institution",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "degree",
      title: "Degree",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "discipline",
      title: "Field of Study",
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
      name: "endDate",
      type: "date",
    }),
    defineField({
      name: "grade",
      title: "Grade / CGPA",
      type: "string",
    }),
    defineField({
      name: "description",
      type: "text",
    }),
    defineField({
      name: "thesis",
      title: "Thesis Title",
      type: "string",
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
      title: "institution",
      subtitle: "degree",
      media: "logo",
    },
  },
});
