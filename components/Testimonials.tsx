import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Testimonial } from '../types';
import { Reveal } from '../utils/Reveal';

const testimonialsData: Testimonial[] = [
    {
        id: 1,
        name: "Sari Handayani",
        role: "Ibu Rumah Tangga",
        comment: "Awalnya bingung uang belanja lari ke mana aja. Pake Template Budget Bulanan EZPlan, sekarang cashflow rumah tangga jadi rapi banget! Suami juga jadi seneng.",
        avatar: "https://picsum.photos/100/100?random=10"
    },
    {
        id: 2,
        name: "Budi Santoso",
        role: "Pemilik Kedai Kopi",
        comment: "Stock Tracker-nya life saver banget buat UMKM kecil kayak saya. Gak perlu software mahal, cukup pake Google Sheet di HP karyawan, stok kepantau real-time.",
        avatar: "https://picsum.photos/100/100?random=11"
    },
    {
        id: 3,
        name: "Anisa Putri",
        role: "Mahasiswa",
        comment: "Harganya ramah banget di kantong mahasiswa. Habit tracker-nya estetik, bikin semangat buat ngisi checklist tiap hari. Highly recommended!",
        avatar: "https://picsum.photos/100/100?random=12"
    }
];

export const Testimonials: React.FC = () => {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent(current === testimonialsData.length - 1 ? 0 : current + 1);
    };

    const prevSlide = () => {
        setCurrent(current === 0 ? testimonialsData.length - 1 : current - 1);
    };

    // Auto slide
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [current]);

    return (
        <section id="testimonials" className="py-20 bg-yellow-50 overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <Reveal width="100%">
                        <h2 className="text-3xl md:text-4xl font-bold text-ezBlack mb-2">Kata Mereka</h2>
                        <p className="text-gray-600">Ribuan pengguna telah terbantu oleh EZPlan</p>
                    </Reveal>
                </div>

                <div className="relative">
                    <Reveal>
                        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center border border-yellow-100 relative">
                            {/* Quote Icon Background */}
                            <div className="absolute top-6 left-8 text-yellow-100 text-9xl font-serif leading-none select-none -z-0">
                                "
                            </div>
                            
                            <div className="relative z-10">
                                <div className="flex justify-center mb-6">
                                    <img 
                                        src={testimonialsData[current].avatar} 
                                        alt={testimonialsData[current].name} 
                                        className="w-20 h-20 rounded-full border-4 border-ezYellow object-cover shadow-md"
                                    />
                                </div>
                                
                                <div className="flex justify-center gap-1 mb-6 text-yellow-400">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                                </div>

                                <p className="text-lg md:text-xl text-gray-700 italic mb-8 leading-relaxed">
                                    "{testimonialsData[current].comment}"
                                </p>

                                <div>
                                    <h4 className="font-bold text-lg text-ezBlack">{testimonialsData[current].name}</h4>
                                    <p className="text-sm text-gray-500">{testimonialsData[current].role}</p>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* Navigation Buttons */}
                    <button 
                        onClick={prevSlide}
                        className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg text-ezBlack hover:bg-ezYellow transition-colors focus:outline-none"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button 
                        onClick={nextSlide}
                        className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg text-ezBlack hover:bg-ezYellow transition-colors focus:outline-none"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
};