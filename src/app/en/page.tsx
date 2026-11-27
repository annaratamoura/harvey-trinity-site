import type { Metadata } from "next";
import { MoncalisseHome } from "@/components/sites/moncalisse/moncalisse-home";

export const metadata: Metadata = {
  alternates: { languages: { en: "/en" } },
};

export default function EnglishHome() {
  return <MoncalisseHome />;
}
