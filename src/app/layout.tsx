import type { Metadata } from "next";
import { ServiceWorkerCleanup } from "@/components/service-worker-cleanup";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bani Hafiedz Finance",
    template: "%s | Bani Hafiedz Finance",
  },
  description: "Aplikasi pencatatan keuangan privat keluarga Bani Hafiedz.",
  robots: { index: false, follow: false },
};

// The product is private and session-bound; authenticated pages must not be
// emitted as publicly cacheable static output when data integration begins.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <ServiceWorkerCleanup />
        {children}
      </body>
    </html>
  );
}
