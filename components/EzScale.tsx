
import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Reveal } from '../utils/Reveal';
import { Footer } from './Footer';
import { ProductModal } from './ProductModal';
import { 
    Database, TrendingUp, Users, BookOpen, Target, 
    ShieldCheck, ArrowRight, ArrowDown, LineChart, PieChart, 
    Calculator, Shirt, Store, Wrench, Check, CheckCircle, ChevronDown, ChevronUp
} from 'lucide-react';

interface EzScaleProps {
    onBack: () => void;
}

export const EzScale: React.FC<EzScaleProps> = ({ onBack }) => {
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isBundlingExpanded, setIsBundlingExpanded] = useState(false);

    // Direct link to the image provided (Google Drive ID: 1DnD-nOTGsVteKUL0qWifh3ZFr0Zi9nCo)
    const azProfile = "https://lh3.googleusercontent.com/d/1DnD-nOTGsVteKUL0qWifh3ZFr0Zi9nCo";

    const openModal = (product: any) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    // --- Data Definition based on Blueprint ---

    const eLearningEntry = {
        title: "E-Learning Entry",
        price: "Rp 300.000",
        description: "Langkah awal memahami data untuk bisnis. Cocok untuk pemula yang ingin validasi ide dan belajar fundamental.",
        features: [
            "Problem Solving BRIDGE Framework",
            "Google Sheet untuk Analisis Bisnis",
            "BigQuery + Framework Dasar",
            "Looker Studio Visualization",
            "⚡ Termasuk Survey Validasi Pasar"
        ]
    };

    const eLearningNiche = [
        { name: "Barbershop Analytics", icon: <Users size={20} /> },
        { name: "Laundry Management", icon: <Shirt size={20} /> },
        { name: "Sparepart Inventory", icon: <Wrench size={20} /> },
        { name: "F&B / Coffee Shop", icon: <Store size={20} /> },
    ];

    const bootcampExperts = [
        { 
            title: "Accounting & Finance", 
            expert: "Mas Mamun", 
            role: "Chartered Accountant",
            icon: <Calculator size={16} className="text-blue-600" />,
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400" // Professional Man Suit
        },
        { 
            title: "Tax & Regulation", 
            expert: "Mbak Titis", 
            role: "International Tax License",
            icon: <ShieldCheck size={16} className="text-blue-600" />,
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400" // Professional Woman
        },
        { 
            title: "Forecasting", 
            expert: "Mas Daru", 
            role: "Finance Expert",
            icon: <TrendingUp size={16} className="text-blue-600" />,
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400" // Business Man
        },
        { 
            title: "HR Analytics", 
            expert: "Luthfy", 
            role: "Comp & Benefit Specialist",
            icon: <Users size={16} className="text-blue-600" />,
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400" // Friendly Professional
        },
    ];

    const workshopTools = [
        { title: "Inventory Management", desc: "Kontrol stok anti boncos" },
        { title: "HR Analytics Dashboard", desc: "Monitor performa tim" },
        { title: "Marketing Dashboard", desc: "Tracking ROI iklan & sales" },
        { title: "Finance Projection", desc: "Meramal arus kas masa depan" }
    ];

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
            <Navbar mode="ezscale" onHomeClick={onBack} />
            <ProductModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                product={selectedProduct} 
            />

            {/* --- HERO SECTION --- */}
            <section id="home" className="relative pt-28 pb-16 md:pt-32 md:pb-24 bg-slate-900 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                {/* Fixed overflow issue with blur elements */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-3xl rounded-full translate-x-1/2 pointer-events-none"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-20">
                        
                        {/* LEFT: Text Content */}
                        <div className="flex-1 text-center md:text-left order-2 md:order-1 w-full">
                            <Reveal width="100%">
                                <div className="inline-flex items-center gap-2 bg-blue-900/50 border border-blue-700 px-3 py-1.5 rounded-full text-blue-300 text-xs md:text-sm font-medium mb-6 md:mb-8 mx-auto md:mx-0">
                                    <Database size={14} />
                                    <span>Powered by Synapse Data Works</span>
                                </div>
                                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight tracking-tight">
                                    EzScale
                                </h1>
                                <p className="text-xl md:text-3xl text-blue-200 font-light mb-6 md:mb-8">
                                    Data-Driven Business Problem Solver
                                </p>
                                <p className="text-base md:text-lg text-slate-400 max-w-xl mx-auto md:mx-0 mb-8 md:mb-12 leading-relaxed">
                                    Kami membantu pelaku usaha mengolah data, menarik insight, hingga mengeksekusi solusi lewat 
                                    <span className="text-white font-bold"> Tools, E-learning, Bootcamp, & Coaching.</span>
                                </p>
                                
                                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start w-full">
                                    <button 
                                        onClick={() => document.getElementById('elearning')?.scrollIntoView({behavior: 'smooth'})} 
                                        className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-blue-500/30 flex items-center justify-center gap-2 w-full sm:w-auto"
                                    >
                                        Mulai Belajar
                                    </button>
                                    <button 
                                        onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})} 
                                        className="bg-transparent border border-slate-600 hover:bg-white/5 text-slate-300 px-8 py-3.5 rounded-full font-bold transition-all w-full sm:w-auto"
                                    >
                                        Tentang Kami
                                    </button>
                                </div>
                            </Reveal>
                        </div>

                        {/* RIGHT: Image (Founder) */}
                        <div className="flex-1 relative w-full order-1 md:order-2 flex justify-center md:justify-end">
                            <Reveal delay={0.2}>
                                <div className="relative w-full max-w-[280px] md:max-w-md mx-auto">
                                    {/* Decorative Blob */}
                                    <div className="absolute inset-0 bg-blue-600 rounded-full blur-3xl opacity-20 transform translate-x-4 translate-y-4"></div>
                                    
                                    {/* Image Container */}
                                    <div className="relative rounded-3xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800">
                                        <img 
                                            src={azProfile} 
                                            alt="Muhammad Azhari" 
                                            className="w-full h-auto object-cover object-top transition-all duration-700"
                                        />
                                        
                                        {/* Name Tag Overlay */}
                                        <div className="absolute bottom-0 left-0 w-full bg-slate-900/95 backdrop-blur-md p-4 md:p-5 border-t border-slate-700 text-center md:text-left">
                                            <h3 className="text-white font-bold text-lg md:text-xl">Muhammad Azhari</h3>
                                            <p className="text-blue-400 font-medium text-sm md:text-base">Co-Founder EzScale</p>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        </div>

                    </div>
                </div>
            </section>

            {/* --- 1. E-LEARNING SECTION --- */}
            <section id="elearning" className="py-16 md:py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <Reveal width="100%">
                            <span className="text-blue-600 font-bold tracking-wider uppercase text-xs md:text-sm">Self-Paced Learning</span>
                            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mt-2">Mulai Perjalanan Data Anda</h2>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                        {/* Entry Level */}
                        <Reveal>
                            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 h-full flex flex-col">
                                <div className="bg-slate-900 p-5 md:p-6 text-white flex justify-between items-center">
                                    <h3 className="text-lg md:text-xl font-bold">E-learning Entry</h3>
                                    <span className="bg-blue-600 px-3 py-1 rounded-full text-xs md:text-sm font-bold">Rp 300k</span>
                                </div>
                                <div className="p-6 md:p-8 flex-grow">
                                    <p className="text-slate-600 mb-6 text-sm md:text-base">{eLearningEntry.description}</p>
                                    <ul className="space-y-3 mb-8">
                                        {eLearningEntry.features.map((feat, i) => (
                                            <li key={i} className="flex items-start gap-3 text-slate-700 text-sm md:text-base">
                                                <Check className="text-green-500 shrink-0 mt-1" size={18} />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="p-6 md:p-8 pt-0 mt-auto">
                                    <button 
                                        onClick={() => openModal(eLearningEntry)}
                                        className="w-full py-3 border-2 border-slate-900 text-slate-900 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all text-sm md:text-base"
                                    >
                                        Lihat Detail Kurikulum
                                    </button>
                                </div>
                            </div>
                        </Reveal>

                        {/* Fullstack Niche */}
                        <Reveal delay={0.2}>
                            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100 h-full flex flex-col relative">
                                <div className="absolute top-0 right-0 bg-yellow-400 text-black text-[10px] md:text-xs font-bold px-3 py-1 rounded-bl-lg z-10">Best Value</div>
                                <div className="bg-blue-600 p-5 md:p-6 text-white flex justify-between items-center">
                                    <h3 className="text-lg md:text-xl font-bold">Fullstack per Niche</h3>
                                    <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-xs md:text-sm font-bold">Rp 500k</span>
                                </div>
                                <div className="p-6 md:p-8 flex-grow">
                                    <p className="text-slate-600 mb-6 text-sm md:text-base">Pilih studi kasus yang sesuai dengan bisnis Anda. Output langsung bisa dipakai.</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                        {eLearningNiche.map((niche, i) => (
                                            <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                                <div className="text-blue-500">{niche.icon}</div>
                                                <span className="text-sm font-bold text-slate-700">{niche.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-6 md:p-8 pt-0 mt-auto">
                                    <button 
                                        onClick={() => openModal({
                                            title: "E-learning Fullstack Niche",
                                            price: "Rp 500.000",
                                            description: "Pembelajaran analytics mendalam dengan studi kasus spesifik industri.",
                                            features: ["Barbershop Analytics", "Laundry Management System", "Sparepart Inventory", "F&B Dashboard", "Video Materi + Template"]
                                        })}
                                        className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 text-sm md:text-base"
                                    >
                                        Pilih Niche Bisnis
                                    </button>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

             {/* --- BUNDLING & PATHWAY (Expandable) --- */}
             <section className="py-12 md:py-16 bg-white border-y border-slate-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Reveal width="100%">
                        <div 
                            className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden cursor-pointer hover:border-blue-300 transition-all"
                            onClick={() => setIsBundlingExpanded(!isBundlingExpanded)}
                        >
                            <div className="p-5 md:p-6 flex justify-between items-center">
                                <div className="flex items-center gap-3 md:gap-4">
                                    <div className="bg-blue-100 p-2 md:p-3 rounded-full text-blue-600">
                                        <Target size={20} className="md:w-6 md:h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg md:text-xl font-bold text-slate-900">Bundling & Pathway</h3>
                                        <p className="text-slate-500 text-xs md:text-sm">Lihat rekomendasi alur belajar hemat</p>
                                    </div>
                                </div>
                                {isBundlingExpanded ? <ChevronUp className="text-slate-400"/> : <ChevronDown className="text-slate-400"/>}
                            </div>
                            
                            {/* Expanded Content */}
                            {isBundlingExpanded && (
                                <div className="px-5 md:px-6 pb-6 md:pb-8 pt-0 border-t border-slate-200 bg-white animate-in slide-in-from-top-4 duration-300">
                                    <div className="mt-6 space-y-6">
                                        {/* Paket Hemat Pathway */}
                                        <div className="flex flex-col md:flex-row gap-4 items-center bg-blue-50 p-4 rounded-xl border border-blue-100">
                                            <span className="font-bold text-blue-800 shrink-0 w-full md:w-auto text-center md:text-left">Paket Hemat</span>
                                            
                                            {/* Visual Pathway Mobile (Vertical) & Desktop (Horizontal) */}
                                            <div className="flex flex-col md:flex-row items-center gap-2 text-sm text-slate-700 flex-wrap justify-center w-full md:w-auto">
                                                <div className="bg-white px-3 py-1 rounded-md border border-blue-100 shadow-sm w-full md:w-auto text-center">3 E-learning Entry</div>
                                                
                                                <ArrowDown size={14} className="md:hidden text-blue-400" />
                                                <ArrowRight size={14} className="hidden md:block text-blue-400" />
                                                
                                                <div className="bg-white px-3 py-1 rounded-md border border-blue-100 shadow-sm w-full md:w-auto text-center">Fullstack</div>
                                                
                                                <ArrowDown size={14} className="md:hidden text-blue-400" />
                                                <ArrowRight size={14} className="hidden md:block text-blue-400" />
                                                
                                                <div className="bg-white px-3 py-1 rounded-md border border-blue-100 shadow-sm w-full md:w-auto text-center">Bootcamp</div>
                                            </div>
                                        </div>

                                        {/* Premium Pathway */}
                                        <div className="flex flex-col md:flex-row gap-4 items-center bg-slate-900 text-white p-4 rounded-xl">
                                            <span className="font-bold text-yellow-400 shrink-0 w-full md:w-auto text-center md:text-left">Premium</span>
                                            <div className="flex flex-col md:flex-row items-center gap-2 text-sm text-slate-300 flex-wrap justify-center w-full md:w-auto">
                                                <span>E-learning All Access</span>
                                                <span className="text-slate-500 hidden md:inline">+</span>
                                                <ArrowDown size={14} className="md:hidden text-slate-600" />
                                                <span>Bootcamp</span>
                                                <span className="text-slate-500 hidden md:inline">+</span>
                                                <ArrowDown size={14} className="md:hidden text-slate-600" />
                                                <span>Coaching</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* --- 2. BOOTCAMP SECTION --- */}
            <section id="bootcamp" className="py-16 md:py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-slate-50 via-blue-100 to-slate-50"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Reveal width="100%">
                        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 text-center md:text-left">
                            <div>
                                <h2 className="text-2xl md:text-4xl font-bold text-slate-900">Bootcamp Expert</h2>
                                <p className="text-slate-500 mt-2 text-base md:text-lg">Belajar langsung dari praktisi berlisensi.</p>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <span className="text-xl md:text-2xl font-bold text-blue-600">Rp 1jt - 2,5jt</span>
                            </div>
                        </div>
                    </Reveal>

                    {/* Bootcamp Grid - Professional Layout */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {bootcampExperts.map((expert, index) => (
                            <Reveal key={index} delay={index * 0.1}>
                                <div 
                                    className="group bg-white hover:bg-slate-50 p-6 pt-10 rounded-2xl border border-slate-100 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer text-center relative overflow-hidden h-full flex flex-col items-center"
                                    onClick={() => openModal({
                                        title: `Bootcamp ${expert.title}`,
                                        price: "Rp 1.000.000 - Rp 2.500.000",
                                        description: `Sesi intensif bersama ${expert.expert} (${expert.role}) untuk mendalami ${expert.title}.`,
                                        features: ["Live Session", "Studi Kasus Real", "Sertifikat", "Networking"]
                                    })}
                                >
                                    {/* Expert Image - Circular with professional styling */}
                                    <div className="relative w-28 h-28 mb-6">
                                        <div className="absolute inset-0 bg-blue-100 rounded-full scale-95 group-hover:scale-105 transition-transform duration-500"></div>
                                        <img 
                                            src={expert.image} 
                                            alt={expert.expert} 
                                            className="w-full h-full object-cover rounded-full border-[3px] border-white shadow-md relative z-10 group-hover:scale-105 transition-transform duration-500"
                                        />
                                        {/* Icon Badge */}
                                        <div className="absolute bottom-1 right-1 bg-white p-1.5 rounded-full shadow-md border border-slate-100 text-blue-600 z-20">
                                            {expert.icon}
                                        </div>
                                    </div>

                                    {/* Title Field */}
                                    <h3 className="font-extrabold text-lg text-slate-900 mb-2">{expert.title}</h3>
                                    
                                    {/* Divider */}
                                    <div className="w-8 h-1 bg-blue-100 rounded-full mb-3"></div>

                                    {/* Name & Role */}
                                    <div className="mt-auto">
                                        <p className="text-slate-800 font-bold">{expert.expert}</p>
                                        <div className="inline-block bg-slate-100 px-2 py-0.5 rounded text-[10px] md:text-xs text-slate-500 uppercase tracking-wide mt-1 font-semibold">
                                            {expert.role}
                                        </div>
                                    </div>
                                    
                                    {/* Hover Action */}
                                    <div className="mt-6 w-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                        <span className="w-full py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-bold flex items-center justify-center gap-1 hover:bg-blue-100 transition-colors">
                                            Lihat Detail <ArrowRight size={14}/>
                                        </span>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- 3. WORKSHOP & TOOLS --- */}
            <section id="workshop" className="py-16 md:py-24 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
                        <Reveal>
                            <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">Workshop & <br /><span className="text-blue-400">Custom Tools</span></h2>
                            <p className="text-slate-400 text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
                                Custom Template & Sistem berbasis Google Workspace. Mulai dari Finance, HR, Inventory, hingga Marketing.
                            </p>
                            <ul className="space-y-4 mb-8 text-sm md:text-base">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"></div>
                                    <span>Rp 500k - Rp 10jt (Tergantung kompleksitas)</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"></div>
                                    <span>Format: Online/Offline 1-2 Hari Intensif</span>
                                </li>
                            </ul>
                            <div className="flex gap-4">
                                <button onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})} className="bg-white text-slate-900 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors w-full sm:w-auto">
                                    Konsultasi Tools
                                </button>
                            </div>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {workshopTools.map((tool, idx) => (
                                    <div key={idx} className="bg-white/5 border border-white/10 p-5 rounded-xl hover:bg-white/10 transition-colors">
                                        <div className="bg-blue-600/20 w-fit p-2 rounded-lg mb-3">
                                            <PieChart size={20} className="text-blue-400" />
                                        </div>
                                        <h4 className="font-bold text-base md:text-lg mb-1">{tool.title}</h4>
                                        <p className="text-slate-400 text-xs md:text-sm">{tool.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* --- 4. HIGH TICKET COACHING --- */}
            <section id="coaching" className="py-16 md:py-24 bg-blue-600 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <Reveal width="100%">
                        <div className="inline-block bg-white/20 px-4 py-1 rounded-full text-xs md:text-sm font-bold mb-6 backdrop-blur-sm">
                            High-Ticket Program
                        </div>
                        <h2 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6">1-on-1 Coaching</h2>
                        <p className="text-base md:text-xl text-blue-100 mb-4 leading-relaxed">
                            Pendampingan eksklusif selama 6–12 bulan untuk bisnis yang butuh monitoring data dan implementasi strategi berkelanjutan.
                        </p>
                        <p className="text-2xl md:text-3xl font-bold mb-8 md:mb-10">Rp 5jt - 10jt</p>
                        
                        <div className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/20 mb-8 md:mb-10 text-left grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-sm md:text-base">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-blue-300 shrink-0" /> <span>Audit & Setup Data Bisnis</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-blue-300 shrink-0" /> <span>Monthly Performance Review</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-blue-300 shrink-0" /> <span>Custom Strategic Dashboard</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-blue-300 shrink-0" /> <span>Direct Access to Consultants</span>
                            </div>
                        </div>

                        <button 
                            onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                            className="bg-white text-blue-600 px-8 md:px-10 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-blue-50 transition-transform hover:scale-105 shadow-xl w-full sm:w-auto"
                        >
                            Booking Jadwal (Waitlist)
                        </button>
                    </Reveal>
                </div>
            </section>

            {/* --- 5. ABOUT US --- */}
            <section id="about" className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                        <Reveal>
                            <img 
                                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800&h=600" 
                                alt="Team Meeting" 
                                className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full"
                            />
                        </Reveal>
                        <Reveal delay={0.2}>
                            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 md:mb-6">
                                Synapse Data Works
                            </h2>
                            <p className="text-base md:text-lg text-slate-600 mb-6 leading-relaxed">
                                Kami adalah konsultan data yang berfokus pada solusi praktis. Misi kami sederhana: <strong className="text-blue-600">Making Data Useful.</strong> Tidak perlu istilah rumit, yang penting dampaknya nyata buat bisnis.
                            </p>
                            
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-700">L</div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Luthfy</h4>
                                        <p className="text-sm text-slate-500">Co-Founder & HR Analytics Lead</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-700">A</div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Azhari</h4>
                                        <p className="text-sm text-slate-500">Co-Founder & Tech Lead</p>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* --- 6. CONTACT --- */}
            <section id="contact" className="py-16 md:py-24 bg-slate-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Reveal width="100%">
                        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-12 border border-slate-200">
                            <div className="text-center mb-8 md:mb-10">
                                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 md:mb-4">Hubungi Kami</h2>
                                <p className="text-slate-500 text-sm md:text-base">Konsultasikan kebutuhan data bisnis Anda atau tanya seputar program kami.</p>
                            </div>

                            <form className="space-y-4 md:space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Nama</label>
                                        <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors" placeholder="Nama Lengkap" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">WhatsApp</label>
                                        <input type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors" placeholder="0812..." />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors" placeholder="email@bisnis.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Pesan / Kebutuhan</label>
                                    <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors" placeholder="Saya tertarik dengan bootcamp..."></textarea>
                                </div>
                                <button type="button" className="w-full bg-slate-900 text-white font-bold py-3 md:py-4 rounded-lg hover:bg-slate-800 transition-colors">
                                    Kirim Pesan
                                </button>
                            </form>
                        </div>
                    </Reveal>
                </div>
            </section>

            <Footer mode="ezscale" />
        </div>
    );
};
