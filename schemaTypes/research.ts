
import { defineType, defineField, defineArrayMember } from "sanity";

export default defineType({
  name: "research",
  title: "Research Projects",
  type: "document",

  groups: [
    { name: "general", title: "Overview", default: true },
    { name: "science", title: "Scientific Content" },
    { name: "media", title: "Figures and Media" },
    { name: "experience", title: "Interactive Experience" },
  ],

  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      group: "general",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: { source: "title" },
      group: "general",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "summary",
      title: "Short Description",
      type: "text",
      rows: 3,
      group: "general",
    }),

    defineField({
      name: "institution",
      title: "Institution",
      type: "string",
      group: "general",
    }),

    defineField({
      name: "supervisor",
      title: "Supervisor",
      type: "string",
      group: "general",
    }),

    defineField({
      name: "status",
      title: "Research Status",
      type: "string",
      group: "general",
      initialValue: "ongoing",
      options: {
        list: [
          { title: "Ongoing", value: "ongoing" },
          { title: "Completed", value: "completed" },
        ],
      },
    }),

    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
      group: "general",
    }),

    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
      group: "general",
    }),

    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "science",
    }),

    defineField({
      name: "content",
      title: "Scientific Content",
      type: "array",
      group: "science",
      of: [
        defineArrayMember({ type: "block" }),

        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "caption",
              type: "string",
              title: "Caption",
            }),
            defineField({
              name: "alt",
              type: "string",
              title: "Alternative Text",
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: "publications",
      title: "Related Publications",
      type: "array",
      group: "science",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "publication" }],
        }),
      ],
    }),

    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      group: "media",
    }),

    defineField({
      name: "figures",
      title: "Scientific Figures",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "image",
          fields: [
            defineField({
              name: "caption",
              title: "Figure Caption",
              type: "text",
            }),
            defineField({
              name: "alt",
              title: "Alternative Text",
              type: "string",
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: "sceneId",
      title: "Scientific Environment",
      type: "string",
      group: "experience",

      initialValue: "none",

      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Silicon Anodes", value: "silicon" },
          { title: "Polymer Electrolytes", value: "polymer" },
          { title: "Operando Raman", value: "raman" },
          { title: "Plasmonics", value: "plasmonics" },
          { title: "External Electric Fields", value: "electricfield" },
          { title: "Porous Silicon", value: "poroussilicon" },
        ],
      },
    }),

    defineField({
      name: "experienceTitle",
      title: "On-Screen Title",
      type: "string",
      group: "experience",
    }),

    defineField({
      name: "experienceDescription",
      title: "On-Screen Description",
      type: "text",
      rows: 3,
      group: "experience",
    }),

    defineField({
      name: "showOnHome",
      title: "Include in Homepage Experience",
      type: "boolean",
      initialValue: false,
      group: "experience",
    }),

    defineField({
      name: "sceneOrder",
      title: "Homepage Sequence",
      type: "number",
      initialValue: 100,
      validation: (Rule) => Rule.integer().min(0),
      group: "experience",
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "status",
      media: "coverImage",
    },
  },
});
