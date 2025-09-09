// src/app/components/beranda/WhoWeAre.tsx

import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

export default function WhoWeAre() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Kolom Gambar */}
        <div>
          <Image
            src="/images/TVKU.jpg" // Pastikan gambar ini ada di public/images
            alt="Tentang TVKU"
            width={600}
            height={400}
            className="rounded-lg shadow-lg object-cover"
          />
        </div>

        {/* Kolom Konten */}
        <div className="prose max-w-none">
          <h2 className="text-3xl font-bold mb-4">Tentang TVKU</h2>
          <p className="text-gray-600 leading-relaxed">
            TVKU adalah stasiun televisi komunitas yang beroperasi di bawah naungan Universitas Dian Nuswantoro, Semarang. Kami berkomitmen untuk menyajikan konten yang edukatif, informatif, dan menghibur bagi masyarakat luas, khususnya di lingkungan akademik.
          </p>
          <ul className="mt-4 space-y-2">
            <li className="flex items-center">
              <CheckCircle className="text-[#1ABC9C] mr-3" size={20} />
              <span>Konten Edukatif dan Inspiratif</span>
            </li>
            <li className="flex items-center">
              <CheckCircle className="text-[#1ABC9C] mr-3" size={20} />
              <span>Produksi Kualitas Tinggi</span>
            </li>
            <li className="flex items-center">
              <CheckCircle className="text-[#1ABC9C] mr-3" size={20} />
              <span>Wadah Kreativitas Mahasiswa</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}