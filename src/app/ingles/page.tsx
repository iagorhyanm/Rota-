import type { Metadata } from "next";
import { EnglishPractice } from "@/components/ingles/english-practice";
import { PageHeader, Screen } from "@/components/ui/page";
import { englishProgress, englishScenes } from "@/lib/seed";

export const metadata: Metadata = { title: "Inglês na hora" };

export default function EnglishPage() {
  return (
    <Screen gap="gap-3">
      <PageHeader title="Inglês na hora" subtitle="Treine a frase antes de precisar dela" />
      <EnglishPractice scenes={englishScenes} progress={englishProgress} />
    </Screen>
  );
}
