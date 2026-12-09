import type { Metadata } from "next";
import { EnglishPractice } from "@/components/ingles/english-practice";
import { PageHeader, Screen } from "@/components/ui/page";
import { SCENES } from "@/lib/english";
import { requireUser } from "@/server/auth";
import { englishProgress } from "@/server/english";

export const metadata: Metadata = { title: "Inglês na hora" };

export default async function EnglishPage() {
  const user = await requireUser("/ingles");
  const progress = await englishProgress(user.id);
  return (
    <Screen gap="gap-3">
      <PageHeader title="Inglês na hora" subtitle="Treine a frase antes de precisar dela" />
      <EnglishPractice scenes={SCENES} progress={progress} />
    </Screen>
  );
}
