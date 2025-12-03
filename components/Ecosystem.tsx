import React from 'react';
import { Reveal } from '../utils/Reveal';
import { Layout, TrendingUp, ArrowRight } from 'lucide-react';
import { AppMode } from '../types';

interface EcosystemProps {
    onSelect: (mode: AppMode) => void;
}

export const Ecosystem: React.FC<EcosystemProps> = ({ onSelect }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8">
            <div className="max-w-7xl w-full mx-auto">
                <Reveal width="100%">
                    <div className="text-center mb-12 md:mb-16">
                        <div className="inline-block bg-white px-6 py-2 rounded-full shadow-sm border border-gray-100 mb-6">
                            <span className="font-bold text-2xl text-slate-800">EZ <span className="text-slate-400">Ecosystem</span></span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
                            Satu Ekosistem, <br/>Dua Solusi Handal
                        </h1>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                            Pilih jalur yang sesuai dengan kebutuhan Anda saat ini. Kami hadir untuk membantu perencanaan personal hingga skala bisnis.
                        </p>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 max-w-5xl mx-auto">
                    {/* EzPlan Card */}
                    <Reveal delay={0.1} width="100%">
                        <div 
                            onClick={() => onSelect('ezplan')}
                            className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 h-[400px] md:h-[500px] flex flex-col"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-ezYellow/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            <div className="p-8 md:p-12 relative z-10 flex flex-col h-full">
                                <div className="w-14 h-14 bg-ezYellow rounded-2xl flex items-center justify-center mb-6 text-ezBlack shadow-md group-hover:scale-110 transition-transform duration-300">
                                    <Layout size={28} />
                                </div>
                                <h2 className="text-3xl font-bold text-ezBlack mb-3">EzPlan</h2>
                                <p className="text-gray-500 text-lg mb-8">
                                    Rencana digital untuk keluarga, produktivitas, dan keuangan personal.
                                </p>
                                
                                <div className="mt-auto">
                                    <span className="inline-flex items-center gap-2 font-bold text-ezBlack group-hover:gap-4 transition-all">
                                        Masuk ke EzPlan <ArrowRight size={20} />
                                    </span>
                                </div>
                            </div>
                            
                            {/* Decorative Circle */}
                            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-ezYellow/30 rounded-full blur-3xl group-hover:bg-ezYellow/50 transition-colors"></div>
                        </div>
                    </Reveal>

                    {/* EzScale Card */}
                    <Reveal delay={0.2} width="100%">
                        <div 
                            onClick={() => onSelect('ezscale')}
                            className="group relative bg-slate-900 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer border border-slate-800 h-[400px] md:h-[500px] flex flex-col"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            <div className="p-8 md:p-12 relative z-10 flex flex-col h-full">
                                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                                    <TrendingUp size={28} />
                                </div>
                                <h2 className="text-3xl font-bold text-white mb-3">EzScale</h2>
                                <p className="text-slate-400 text-lg mb-8">
                                    Data-driven problem solver. E-learning, Bootcamp, dan Konsultasi Bisnis.
                                </p>
                                
                                <div className="mt-auto">
                                    <span className="inline-flex items-center gap-2 font-bold text-blue-400 group-hover:text-blue-300 group-hover:gap-4 transition-all">
                                        Masuk ke EzScale <ArrowRight size={20} />
                                    </span>
                                </div>
                            </div>

                             {/* Decorative Circle */}
                             <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl group-hover:bg-blue-600/40 transition-colors"></div>
                        </div>
                    </Reveal>
                </div>
                
                <div className="text-center mt-12 text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} Ez Ecosystem. All rights reserved.
                </div>
            </div>
        </div>
    );
};