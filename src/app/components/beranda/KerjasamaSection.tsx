// src/app/components/beranda/KerjasamaSection.tsx

import Image from 'next/image';

// Daftar logo partner. Ini membuat kode JSX lebih bersih.
const partners = [
  { name: 'BAPENDA', src: '/images/kerjasamaygterjalin/bapenda.png' },
  { name: 'Bank Jateng', src: '/images/kerjasamaygterjalin/bjateng.png' },
  { name: 'BNN', src: '/images/kerjasamaygterjalin/bnn.png' },
  { name: 'IESPA', src: '/images/kerjasamaygterjalin/esport.png' },
  { name: 'Halal', src: '/images/kerjasamaygterjalin/halal.png' },
  { name: 'Kemenkumham', src: '/images/kerjasamaygterjalin/kemenkumham.png' },
  { name: 'Kominfo', src: '/images/kerjasamaygterjalin/kominfo.png' },
  { name: 'Komnas Anak', src: '/images/kerjasamaygterjalin/komnasanak.png' },
  { name: 'Komnas HAM', src: '/images/kerjasamaygterjalin/komnasham.png' },
  { name: 'MAJT', src: '/images/kerjasamaygterjalin/majt.png' },
  { name: 'Perhimpunan Dokter', src: '/images/kerjasamaygterjalin/perhimpunandokter.png' },
  { name: 'UIN Walisongo', src: '/images/kerjasamaygterjalin/uin.png' },
  { name: 'YPKPI MRB', src: '/images/kerjasamaygterjalin/ypkpi_mrb.png' },
];

export default function KerjasamaSection() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Kerja Sama yang Terjalin</h2>
          <p className="text-gray-600 mt-2">Kami bangga dapat bekerja sama dengan berbagai institusi terkemuka.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center items-center grayscale hover:grayscale-0 transition-all duration-300">
              <Image
                src={partner.src}
                alt={partner.name}
                width={150}
                height={70}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}