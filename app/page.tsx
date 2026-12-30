import type { Metadata } from "next";
import { edition } from "../src/catalog";
import { Heading } from "@rabbi-kit/react";
import { Landscape } from "../src/landscape";

export const metadata: Metadata = {
  title: edition.rabbi.name + " | harav.fans",
  description: "הרב דוב ליאור, לשעבר רב קריית ארבע וחברון וראש ישיבת ניר.",
  alternates: { canonical: "https://lior.harav.fans/" },
  icons: { icon: "/icon.svg" },
};

export default function Page() {
  return (
    <Landscape
      book={edition.book}
      theme={edition.theme}
      heading={<Heading edition={edition} />}
    />
  );
}
