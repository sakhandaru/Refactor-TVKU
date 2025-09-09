// src/app/components/Footer.tsx

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

// Placeholder untuk recent posts
const recentPosts = [
    { title: "Kunjungan Hormat Rektor USM Malaysia ke Udinus", date: "1 hari yang lalu" },
    { title: "Udinus dan ATeG Malaysia Jajaki Kolaborasi Bidang Teknologi dan Pendidikan", date: "2 hari yang lalu" },
];

export default function Footer() {
    return (
        <footer className="bg-[#282828] text-gray-400">
            <div className="container mx-auto px-4 py-12">
                {/* Widgets Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    {/* Kolom 1: About TVKU */}
                    <div className="space-y-4">
                        <Image src="/images/tvkuwhite2x.png" alt="TVKU Logo" width={150} height={50} />
                        <p className="text-sm leading-relaxed">
                            Televisi Komunitas Universitas Dian Nuswantoro. Media informasi dan hiburan.
                        </p>
                        <div className="flex space-x-3">
                            <Link href="#" className="p-2 bg-gray-700 hover:bg-[#1ABC9C] rounded-full"><Facebook size={16} className="text-white"/></Link>
                            <Link href="#" className="p-2 bg-gray-700 hover:bg-[#1ABC9C] rounded-full"><Twitter size={16} className="text-white"/></Link>
                            <Link href="#" className="p-2 bg-gray-700 hover:bg-[#1ABC9C] rounded-full"><Instagram size={16} className="text-white"/></Link>
                            <Link href="#" className="p-2 bg-gray-700 hover:bg-[#1ABC9C] rounded-full"><Youtube size={16} className="text-white"/></Link>
                        </div>
                    </div>

                    {/* Kolom 2: Program TVKU */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Program TVKU</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-white flex items-center"><ChevronRight size={14} className="mr-1"/> Seputar Udinus</Link></li>
                            <li><Link href="#" className="hover:text-white flex items-center"><ChevronRight size={14} className="mr-1"/> Acara TVKU</Link></li>
                        </ul>
                    </div>

                    {/* Kolom 3: Recent Posts */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Berita Terbaru</h4>
                        <div className="space-y-3">
                            {recentPosts.map((post, index) => (
                                <div key={index} className="text-sm">
                                    <Link href="#" className="hover:text-white font-medium">{post.title}</Link>
                                    <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Kolom 4: Contact Us */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Hubungi Kami</h4>
                        <address className="text-sm not-italic space-y-2">
                            <p>Jl. Nakula I No. 5-11 Semarang</p>
                            <p><strong>Telepon:</strong> (024) 8448188</p>
                            <p><strong>Email:</strong> tvku@tvku.tv</p>
                        </address>
                    </div>

                </div>
            </div>

            {/* Copyright Section */}
            <div className="bg-[#1F1F1F] py-4">
                <div className="container mx-auto px-4 text-center text-sm text-gray-500">
                    &copy; 2024 TVKU SEMARANG. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}