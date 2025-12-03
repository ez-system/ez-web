import React, { useState, useEffect } from 'react';
import { Briefcase, Heart, ArrowRight, Check, Gift, X } from 'lucide-react';
import { Reveal } from '../utils/Reveal';

const bundles = [
    {
        id: 1,
        title: "Career & Productivity Package",
        description: "Sempurna untuk profesional yang ingin naik level",
        price: "Rp 99.000",
        originalPrice: "Rp 150.000",
        tag: "Best Choice",
        icon: <Briefcase className="text-ezYellow" size={28} />,
        color: "bg-blue-50",
        image: "https://img.freepik.com/free-vector/business-team-brainstorming-discussing-startup-project_74855-6909.jpg?w=1060&t=st=1709825000~exp=1709825600~hmac=a1b2c3d4", // Business Illustration
        items: [
            "Ruang Karier",
            "Self Skill Mapping",
            "Goals Planner",
            "Time Blocking",
            "Team Skill Mapping"
        ],
        link: "https://lynk.id/ezplan.id"
    },
    {
        id: 2,
        title: "Family Package",
        description: "Untuk keluarga yang ingin lebih terorganisir",
        price: "Rp 129.000",
        originalPrice: "Rp 180.000",
        tag: "Populer",
        icon: <Heart className="text-ezYellow" size={28} />,
        color: "bg-orange-50",
        image: "https://img.freepik.com/free-vector/happy-family-with-kids-spending-time-together_74855-5284.jpg?w=1060&t=st=1709825000~exp=1709825600~hmac=x1y2z3", // Family Illustration
        items: [
            "Life Plan Anak",
            "Baby Planner",
            "Family Meal Plan",
            "Holiday Planner",
            "Wedding Planner"
        ],
        link: "https://lynk.id/ezplan.id"
    }
];

export const Products: React.FC = () => {
    const [showPopup, setShowPopup] = useState(false);

    // Show popup after 3 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowPopup(true);
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    const scrollToBundles = () => {
        const element = document.getElementById('products');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setShowPopup(false);
        }
    };

    return (
        <section id="products" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <Reveal width="100%">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-ezBlack tracking-tight">
                            Paket Hemat yang Paling Banyak Dipilih
                        </h2>
                    </Reveal>
                    <Reveal width="100%" delay={0.1}>
                        <p className="text-gray-500 text-lg md:text-xl font-medium">
                            Hemat hingga 40% dengan paket bundel pilihan kami
                        </p>
                    </Reveal>
                </div>

                {/* Bundles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {bundles.map((bundle, index) => (
                        <Reveal key={bundle.id} delay={index * 0.2}>
                            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full group relative">
                                
                                {/* Image Header */}
                                <div className="h-56 overflow-hidden relative bg-gray-50">
                                    <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent z-10"></div>
                                    <img 
                                        src={bundle.image} 
                                        alt={bundle.title}
                                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 right-4 z-20">
                                        <span className="bg-ezYellow text-ezBlack text-xs font-bold px-4 py-2 rounded-full shadow-md uppercase tracking-wider">
                                            {bundle.tag}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="p-3 bg-yellow-50 rounded-2xl border border-yellow-100">
                                            {bundle.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-ezBlack leading-tight mb-1">
                                                {bundle.title}
                                            </h3>
                                            <p className="text-gray-500 text-sm">
                                                {bundle.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="h-px w-full bg-gray-100 my-4"></div>

                                    {/* List Items */}
                                    <ul className="space-y-3 mb-8 flex-grow">
                                        {bundle.items.map((item, idx) => (
                                            <li key={idx} className="flex items-center gap-3 text-gray-600 text-sm font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-ezYellow shrink-0"></div>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Price & Action */}
                                    <div className="flex items-center justify-between mb-6">
                                        <div>
                                            <p className="text-3xl font-bold text-ezBlack">{bundle.price}</p>
                                            <p className="text-gray-400 text-sm font-medium line-through decoration-red-400">{bundle.originalPrice}</p>
                                        </div>
                                    </div>

                                    <a 
                                        href={bundle.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full bg-ezYellow text-ezBlack py-4 rounded-xl font-bold hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 group/btn"
                                    >
                                        Lihat Detail
                                        <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>

            {/* Floating Promo Toast */}
            {showPopup && (
                <div className="fixed bottom-6 right-6 z-50 animate-bounce-slow">
                    <div className="bg-ezYellow text-ezBlack px-6 py-4 rounded-full shadow-2xl flex items-center gap-4 relative pr-12 border-2 border-white hover:scale-105 transition-transform cursor-pointer" onClick={scrollToBundles}>
                        <div className="bg-white/30 p-2 rounded-full">
                            <Gift size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-sm">Lihat Paket Hemat</p>
                            <p className="text-xs opacity-80">Diskon Spesial Hari Ini</p>
                        </div>
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowPopup(false);
                            }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-black/5 rounded-full transition-colors"
                        >
                            <X size={16} />
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};