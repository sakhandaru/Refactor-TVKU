// src/app/components/beranda/SliderSection.tsx

'use client';

import Slider from 'react-slick';
import { useSlider } from '@/app/hooks/useSlider';
import Link from 'next/link';
import Image from 'next/image';

// Impor CSS wajib untuk react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SkeletonSlider = () => (
    <div className="animate-pulse bg-gray-300 w-full" style={{ height: '60vh' }}>
        <div className="container mx-auto h-full flex items-center px-4">
            <div className='w-1/2 space-y-4'>
                <div className='h-8 bg-gray-400 rounded w-3/4'></div>
                <div className='h-6 bg-gray-400 rounded w-1/2'></div>
            </div>
        </div>
    </div>
)


export default function SliderSection() {
    const { data: slides, isLoading, isError } = useSlider();

    // Pengaturan untuk slider
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        fade: true,
        cssEase: 'linear'
    };

    if (isLoading) return <SkeletonSlider />;
    if (isError) return (
        <div className="bg-gray-200 text-center py-20">
            <p className="text-red-500">Slider tidak dapat dimuat.</p>
        </div>
    );

    return (
        <section className="relative">
            <Slider {...settings}>
                {slides?.map((slide) => (
                    <div key={slide.id}>
                        <div className="relative w-full" style={{ height: '60vh' }}>
                            <Image
                                src={slide.gambar}
                                alt={slide.judul}
                                layout="fill"
                                objectFit="cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                            <div className="container mx-auto h-full flex items-center relative z-10 px-4">
                                <div className="text-white max-w-2xl">
                                    <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                                        {slide.judul}
                                    </h1>
                                    <p className="text-lg mb-6">{slide.sub_judul}</p>
                                    <Link href={slide.link_berita}>
                                        <a className="bg-[#1ABC9C] text-white font-bold py-3 px-6 rounded-md hover:bg-opacity-90 transition-colors">
                                            Baca Selengkapnya
                                        </a>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    );
}