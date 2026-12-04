
import { defineType, defineField } from "sanity";

export default defineType({
  name: "settings",
  title: "Website Settings",
  type: "document",

  groups: [
    { name: "general", title: "General", default: true },
    { name: "seo", title: "SEO" },
    { name: "experience", title: "Scientific Experience" },
  ],

  fields: [
    defineField({
      name: "siteTitle",
      type: "string",
      initialValue: "Amal M M",
      group: "general",
    }),
    defineField({
      name: "siteDescription",
      type: "text",
      group: "general",
    }),
    defineField({
      name: "favicon",
      type: "image",
      group: "general",
    }),
    defineField({
      name: "footerText",
      type: "string",
      group: "general",
    }),
    defineField({
      name: "seoTitle",
      type: "string",
      group: "seo",
    }),
    defineField({
      name: "seoDescription",
      type: "text",
      rows: 3,
      group: "seo",
    }),
    defineField({
      name: "socialImage",
      title: "Social Sharing Image",
      type: "image",
      group: "seo",
    }),
    defineField({
      name: "enableExperience",
      title: "Enable Scientific Experience",
      type: "boolean",
      initialValue: true,
      group: "experience",
    }),
    defineField({
      name: "fallbackImage",
      title: "Non-3D Homepage Image",
      type: "image",
      group: "experience",
    }),
    defineField({
      name: "showSceneLabels",
      title: "Show Research Scene Labels",
      type: "boolean",
      initialValue: true,
      group: "experience",
    }),
  ],
});
