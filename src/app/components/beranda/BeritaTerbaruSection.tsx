// src/app/components/beranda/BeritaTerbaruSection.tsx

'use client';

import { useBeritaTerbaru } from "@/app/hooks/useBerita";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Berita } from "@/types";

// Komponen untuk skeleton loading
const SkeletonCard = () => (
  <div className="animate-pulse">
    <div className="bg-gray-300 h-48 w-full rounded-md"></div>
    <div className="mt-4">
      <div className="bg-gray-300 h-4 w-1/3 rounded"></div>
      <div className="bg-gray-300 h-6 w-full mt-2 rounded"></div>
    </div>
  </div>
);

export default function BeritaTerbaruSection() {
  // Cukup panggil hook! Semua state (loading, error, data) sudah di-handle.
  const { data: berita, isLoading, isError } = useBeritaTerbaru(3); // Ambil 3 berita terbaru

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Berita Terbaru</h2>
          <Link href="/berita" className="flex items-center text-[#1ABC9C] font-semibold hover:underline">
            Lihat Semua <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>

        {/* Tampilan Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {/* Tampilan Error */}
        {isError && (
          <div className="text-center text-red-500 bg-red-100 p-4 rounded-md">
            Gagal memuat berita. Silakan coba lagi nanti.
          </div>
        )}

        {/* Tampilan Data Sukses */}
        {berita && (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {berita.map((item: Berita) => (
              <div key={item.id} className="group">
                <Link href={`/berita/show/${item.slug}`}>
                    <div className="overflow-hidden rounded-lg mb-4">
                        <Image
                            src={item.gambar} // Pastikan URL gambar dari API valid
                            alt={item.judul}
                            width={400}
                            height={250}
                            className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300"
                        />
                    </div>
                    <p className="text-sm text-gray-500 mb-1">{new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#1ABC9C] transition-colors">
                        {item.judul}
                    </h3>
                </Link>
              </div>
            ))}
           </div>
        )}
      </div>
    </section>
  );
}