// src/app/[lang]/contact/page.tsx

import PageTitle from "@/app/components/PageTitle";
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  const breadcrumbs = [
    { href: '/', label: 'Beranda' },
    { href: '/contact', label: 'Kontak' },
  ];

  return (
    <>
      <PageTitle title="Kontak Kami" breadcrumbs={breadcrumbs} />

      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Google Maps Iframe */}
          <div className="mb-12">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.222718381867!2d110.4067303147732!3d-6.98294499495758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708b4ec52229d7%3A0xc791d6abc20a5c28!2sUniversitas%20Dian%20Nuswantoro!5e0!3m2!1sid!2sid!4v1623403082531!5m2!1sid!2sid"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              title="Lokasi TVKU"
            ></iframe>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-semibold mb-6">Kirim Pesan</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Nama Lengkap" className="w-full p-3 border rounded-md focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent" />
                  <input type="email" placeholder="Email" className="w-full p-3 border rounded-md focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent" />
                </div>
                <input type="text" placeholder="Subjek" className="w-full p-3 border rounded-md focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent" />
                <textarea placeholder="Pesan Anda" rows={6} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent"></textarea>
                <button type="submit" className="bg-[#1ABC9C] text-white font-bold py-3 px-6 rounded-md hover:bg-opacity-90 transition-colors">
                  Kirim Sekarang
                </button>
              </form>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Alamat</h3>
              <address className="not-italic space-y-3 text-gray-600">
                <p className="flex items-start"><MapPin className="w-5 h-5 mr-3 mt-1 text-[#1ABC9C]" /> Gedung A Lantai 2, Universitas Dian Nuswantoro, Jl. Nakula I No. 5-11 Semarang</p>
                <p className="flex items-center"><Phone className="w-5 h-5 mr-3 text-[#1ABC9C]" /> +62 24 8448188</p>
                <p className="flex items-center"><Mail className="w-5 h-5 mr-3 text-[#1ABC9C]" /> tvku@tvku.tv</p>
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}