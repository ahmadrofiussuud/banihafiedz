import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Detail Transaksi" };

export default function TransactionDetailPage() {
  redirect("/transaksi");
}

