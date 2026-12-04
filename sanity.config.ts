
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const singletonTypes = new Set([
  "profile",
  "settings",
]);

export default defineConfig({
  name: "default",
  title: "Amal — Academic CMS",

  projectId: "2yy95f2v",
  dataset: "production",

  plugins: [
    structureTool({ structure }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    newDocumentOptions: (previous) =>
      previous.filter(
        (item) => !singletonTypes.has(item.templateId)
      ),

    actions: (previous, context) =>
      singletonTypes.has(context.schemaType)
        ? previous.filter(
            (item) =>
              item.action !== "duplicate" &&
              item.action !== "delete"
          )
        : previous,
  },
});
