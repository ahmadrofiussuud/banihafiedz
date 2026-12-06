import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Usaha Keluarga" };

export default function BusinessDetailPage() {
  redirect("/usaha");
}

