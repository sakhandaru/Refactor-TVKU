// src/app/[lang]/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import QueryProvider from "@/app/lib/QueryProvider"; // <-- 1. Impor provider

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TVKU Semarang",
  description: "Televisi Komunitas Universitas Dian Nuswantoro",
};

export default function RootLayout({
  children,
  params
}: {
  children: React.ReactNode,
  params: { lang: string }
}) {
  return (
    <html lang={params.lang}>
      <body className={inter.className}>
        {/* 2. Bungkus konten utama dengan QueryProvider */}
        <QueryProvider> 
          <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">
                  {children}
              </main>
              <Footer />
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}