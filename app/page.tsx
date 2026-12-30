import type { Metadata } from "next";
import { edition } from "../src/catalog";
import { Website } from "../src/website";

export const metadata: Metadata = {
  title: edition.rabbi.name + " | harav.fans",
  description: edition.rabbi.bio,
  alternates: { canonical: "https://lior.harav.fans/" },
  icons: { icon: "/icon.svg" },
};

export default function Page() {
  return <Website />;
}
