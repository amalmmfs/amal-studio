
import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Website Content")
    .items([

      S.listItem()
        .title("Personal Profile")
        .id("profile")
        .child(
          S.document()
            .schemaType("profile")
            .documentId("profile")
        ),

      S.documentTypeListItem("education")
        .title("Education"),

      S.documentTypeListItem("experience")
        .title("Experience"),

      S.divider(),

      S.documentTypeListItem("research")
        .title("Research Projects"),

      S.documentTypeListItem("publication")
        .title("Publications"),

      S.documentTypeListItem("conference")
        .title("Conferences"),

      S.documentTypeListItem("journal")
        .title("Journal"),

      S.divider(),

      S.documentTypeListItem("gallery")
        .title("Gallery"),

      S.divider(),

      S.listItem()
        .title("Website Settings")
        .id("settings")
        .child(
          S.document()
            .schemaType("settings")
            .documentId("settings")
        ),
    ]);
