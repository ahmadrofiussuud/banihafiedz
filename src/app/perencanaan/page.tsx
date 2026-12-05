import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeading } from "@/components/finance/finance-ui";
import { PlanningManager } from "@/components/planning/planning-manager";

export const metadata: Metadata = { title: "Perencanaan" };

export default function PlanningPage() {
  return <AppShell><PageHeading eyebrow="Rencana" title="Perencanaan Keuangan" description="Susun kebutuhan mendatang tanpa mengurangi saldo aktual sebelum benar-benar direalisasikan."/><PlanningManager/></AppShell>;
}

