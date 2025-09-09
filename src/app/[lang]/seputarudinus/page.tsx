// src/app/[lang]/seputarudinus/page.tsx

import PageTitle from "@/app/components/PageTitle";
import Image from "next/image";
import Link from "next/link";

// Data placeholder spesifik untuk halaman ini
const seputarUdinusItems = [
    { imgSrc: "/images/placeholder.jpg", title: "Wisuda Udinus ke-75", category: "Acara Kampus" },
    { imgSrc: "/images/placeholder.jpg", title: "Prestasi Mahasiswa FTI", category: "Akademik" },
    { imgSrc: "/images/placeholder.jpg", title: "Dinus Fest 2024", category: "Event" },
    // ... item lainnya
];

export default function SeputarUdinusPage() {
    const breadcrumbs = [
        { href: '/', label: 'Beranda' },
        { href: '/seputarudinus', label: 'Seputar Udinus' },
    ];

    return (
        <>
            <PageTitle title="Seputar Udinus" breadcrumbs={breadcrumbs} />

            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {seputarUdinusItems.map((item, index) => (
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