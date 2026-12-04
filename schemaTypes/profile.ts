
import { defineType, defineField, defineArrayMember } from "sanity";

export default defineType({
  name: "profile",
  title: "Personal Profile",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "designation",
      title: "Current Position",
      type: "string",
    }),

    defineField({
      name: "affiliation",
      title: "Institution",
      type: "string",
    }),

    defineField({
      name: "location",
      title: "Location",
      type: "string",
    }),

    defineField({
      name: "portrait",
      title: "Profile Photograph",
      type: "image",
      options: { hotspot: true },
    }),

    defineField({
      name: "biography",
      title: "Biography",
      type: "array",
      of: [
        defineArrayMember({ type: "block" }),
      ],
    }),

    defineField({
      name: "researchInterests",
      title: "Research Interests",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),

    defineField({
      name: "cv",
      title: "Curriculum Vitae",
      type: "file",
      options: {
        accept: "application/pdf",
      },
    }),

    defineField({
      name: "email",
      title: "Professional Email",
      type: "email",
    }),

    defineField({
      name: "linkedin",
      title: "LinkedIn",
      type: "url",
    }),

    defineField({
      name: "googleScholar",
      title: "Google Scholar",
      type: "url",
    }),

    defineField({
      name: "orcid",
      title: "ORCID",
      type: "url",
    }),

    defineField({
      name: "github",
      title: "GitHub",
      type: "url",
    }),
  ],
});
