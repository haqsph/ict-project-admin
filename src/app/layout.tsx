import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ICTPro - Enterprise Admin Manajemen Proyek ICT",
  description: "Dashboard Admin Next.js + MySQL bergaya ICTPro untuk mengelola Proyek ICT dan Item Kegiatan",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
