// src/app/components/Navbar.tsx

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Menu, X, ChevronDown } from 'lucide-react';
import { useLanguageStore } from '@/app/store/languageStore'; // <-- 1. Impor store


// Data menu bisa dipisahkan agar lebih rapi
const menuItems = [
  { href: '/', label: 'Beranda' },
  { href: '/livestream', label: 'Livestream' },
  { href: '/berita', label: 'Berita' },
  { href: '/program', label: 'Program' },
  { href: '/seputarudinus', label: 'Seputar Udinus' },
  { href: '/contact', label: 'Kontak' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 2. Gunakan hook untuk mengakses state dan action
  const { lang, setLang } = useLanguageStore();

  // Fungsi untuk mengganti bahasa (contoh sederhana)
  const toggleLanguage = () => {
    const newLang = lang === 'id' ? 'en' : 'id';
    setLang(newLang);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* ====== TOP BAR ====== */}
      <div className="bg-[#1ABC9C] text-white py-2 px-4 text-xs hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex space-x-4">
            <span className="flex items-center"><Phone size={14} className="mr-2" /> +62 24 8448188</span>
            <span className="flex items-center"><Mail size={14} className="mr-2" /> tvku@tvku.tv</span>
          </div>
          <div className="flex items-center">
            <MapPin size={14} className="mr-2" /> Gedung A Lantai 2, Universitas Dian Nuswantoro
          </div>
        </div>
      </div>

      {/* ====== MAIN HEADER ====== */}
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/images/tvkublue2x.png" // Pastikan gambar ini sudah dicopy ke public/images
            alt="TVKU Logo"
            width={120}
            height={40}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-gray-700">
          {menuItems.map((item) => (
            <Link key={item.label} href={item.href} className="hover:text-[#1ABC9C] transition-colors">
              {item.label}
            </Link>
          ))}
          {/* Language Switcher Example */}
          <div
            onClick={toggleLanguage} // 3. Panggil fungsi saat di-klik
            className="flex items-center cursor-pointer hover:text-[#1ABC9C]"
          >
            {/* 4. Tampilkan state bahasa saat ini */}
            <span className="uppercase">{lang}</span> 
            <ChevronDown size={16} />
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* ====== MOBILE MENU (Conditional Rendering) ====== */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white absolute top-full left-0 w-full shadow-lg">
          <nav className="flex flex-col p-4 space-y-2">
            {menuItems.map((item) => (
              <Link key={item.label} href={item.href} className="p-2 hover:bg-gray-100 rounded" onClick={() => setIsMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
             <div className="p-2 flex items-center border-t mt-2">
                <span>ID</span>
                <ChevronDown size={16} className="ml-1" />
             </div>
          </nav>
        </div>
      )}
    </header>
  );
}