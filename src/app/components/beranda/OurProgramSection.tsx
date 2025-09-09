// src/app/components/beranda/OurProgramSection.tsx

'use client';

import { useSemuaProgram } from '@/app/hooks/useProgram';
import Image from 'next/image';
import Link from 'next/link';
import type { Program } from '@/types';
import { ArrowRight } from 'lucide-react';

const SkeletonCard = () => (
    <div className="animate-pulse">
        <div className="bg-gray-300 h-56 w-full rounded-lg"></div>
    </div>
);

export default function OurProgramSection() {
    const { data: programs, isLoading, isError } = useSemuaProgram();

    return (
        <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold">Program Unggulan</h2>
                    <p className="text-gray-600 mt-2">Saksikan berbagai program menarik dari kami.</p>
                </div>

                {isLoading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <SkeletonCard /><SkeletonCard /><SkeletonCard /><SkeletonCard />
                    </div>
                )}
                
                {isError && <p className="text-center text-red-500">Gagal memuat program.</p>}

                {programs && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {programs.slice(0, 4).map((program: Program) => ( // Tampilkan 4 program saja
                            <Link href={`/program/${program.slug}`} key={program.id}>
                                <a className="group block relative rounded-lg overflow-hidden shadow-lg">
                                    <Image
                                        src={program.thumbnail}
                                        alt={program.nama_program}
                                        width={400}
                                        height={500}
                                        className="w-full h-56 object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end p-4 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                                        <h3 className="text-white text-lg font-bold">{program.nama_program}</h3>
                                    </div>
                                </a>
                            </Link>
                        ))}
                    </div>
                )}
                <div className="text-center mt-8">
                    <Link href="/program">
                        {/* <a className="inline-flex items-center text-white bg-[#1ABC9C] font-semibold py-2 px-5 rounded-md hover:bg-opacity-90">
                            Lihat Semua Program <ArrowRight size={18} className="ml-2" />
                        </a> */}
                    </Link>
                </div>
            </div>
        </section>
    );
}