// src/app/[lang]/program/page.tsx

import PageTitle from "@/app/components/PageTitle";
import Image from "next/image";
import Link from "next/link";

// Data placeholder, nantinya akan diambil dari API
const programItems = [
    { imgSrc: "/images/placeholder.jpg", title: "Seputar Udinus", category: "Berita" },
    { imgSrc: "/images/placeholder.jpg", title: "Acara TVKU", category: "Hiburan" },
    { imgSrc: "/images/placeholder.jpg", title: "Bincang Santai", category: "Talkshow" },
    { imgSrc: "/images/placeholder.jpg", title: "Klinik Sehat", category: "Kesehatan" },
    // Tambahkan item lain sesuai kebutuhan
];

export default function ProgramPage() {
    const breadcrumbs = [
        { href: '/', label: 'Beranda' },
        { href: '/program', label: 'Program' },
    ];

    return (
        <>
            <PageTitle title="Program" breadcrumbs={breadcrumbs} />

            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {programItems.map((item, index) => (
                            <div key={index} className="group border rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                                <Link href="#">
                                    <div className="relative">
                                        <Image src={item.imgSrc} alt={item.title} width={500} height={300} className="w-full h-48 object-cover"/>
                                    </div>
                                    <div className="p-4">
                                        <p className="text-sm text-[#1ABC9C] font-semibold">{item.category}</p>
                                        <h3 className="text-lg font-bold text-gray-800 mt-1 group-hover:text-[#1ABC9C] transition-colors">{item.title}</h3>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}