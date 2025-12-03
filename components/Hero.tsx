import React from 'react';
import { Users, Star, CheckCircle } from 'lucide-react';
import { Reveal } from '../utils/Reveal';

export const Hero: React.FC = () => {
    const scrollToProducts = () => {
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen flex flex-col justify-center items-center bg-[#FFFCF0] pt-28 pb-20 overflow-hidden">
            
            {/* Background Decorative Elements (Doodles) */}
            <div className="absolute top-32 left-10 md:left-20 opacity-20 animate-pulse">
                <CheckCircle size={48} className="text-ezYellow" />
            </div>
            <div className="absolute top-40 right-10 md:right-32 opacity-20">
                <Star size={40} className="text-yellow-500 rotate-12" />
            </div>
            <div className="absolute bottom-32 left-10 opacity-10">
                <Users size={64} className="text-gray-400" />
            </div>
            <div className="absolute bottom-40 right-5 md:right-20 opacity-20">
                <div className="w-16 h-16 rounded-full border-4 border-ezYellow"></div>
            </div>

            {/* Subtle Background Image (Dashboard/Laptop) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[70%] h-auto opacity-5 z-0 pointer-events-none">
                 {/* Using a generic dashboard placeholder or SVG representation */}
                 <img 
                    src="https://img.freepik.com/free-vector/dashboard-interface-user-panel-template_23-2148259469.jpg" 
                    alt="Dashboard Background" 
                    className="w-full h-full object-contain grayscale blur-[2px]"
                 />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 text-center">
                
                {/* Main Content */}
                <div className="max-w-5xl mx-auto space-y-6">
                    
                    {/* Headline */}
                    <Reveal width="100%">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-ezBlack leading-tight tracking-tight">
                            Hidup Itu Lebih Mudah <br />
                            <span className="text-yellow-400 drop-shadow-sm">Kalau Ada Rencananya</span>
                        </h1>
                    </Reveal>

                    {/* Subheadline */}
                    <Reveal delay={0.1} width="100%">
                        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mt-4 font-medium">
                            Template Google Sheet yang rapi, otomatis, dan bikin hidup lebih terarah.
                        </p>
                    </Reveal>

                    {/* Buttons */}
                    <Reveal delay={0.2} width="100%">
                        <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center items-center">
                            <button 
                                onClick={scrollToProducts}
                                className="w-full sm:w-auto bg-ezYellow text-ezBlack px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                            >
                                Lihat Semua Template
                            </button>
                            <button 
                                onClick={scrollToProducts}
                                className="w-full sm:w-auto bg-white border-2 border-ezYellow text-ezBlack px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-50 hover:shadow-md transition-all duration-300"
                            >
                                Coba Paket Hemat
                            </button>
                        </div>
                    </Reveal>
                </div>

                {/* Stats / Social Proof Pill */}
                <Reveal delay={0.4} width="100%">
                    <div className="mt-16 flex justify-center">
                        <div className="bg-white px-8 py-4 rounded-full shadow-lg border border-gray-100 flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mx-4">
                            <div className="flex items-center gap-3">
                                <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
                                    <Users size={20} />
                                </div>
                                <div className="text-left">
                                    <p className="font-bold text-ezBlack text-lg leading-none">4.400+</p>
                                    <p className="text-xs text-gray-500 font-medium">Pengguna</p>
                                </div>
                            </div>

                            {/* Divider (Hidden on mobile) */}
                            <div className="hidden sm:block w-px h-8 bg-gray-200"></div>

                            <div className="flex items-center gap-3">
                                <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
                                    <Star size={20} fill="currentColor" />
                                </div>
                                <div className="text-left">
                                    <p className="font-bold text-ezBlack text-lg leading-none">200+</p>
                                    <p className="text-xs text-gray-500 font-medium">Ulasan Nyata</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};