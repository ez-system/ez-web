
import React, { useState } from 'react';
import { Reveal } from '../utils/Reveal';
import { Heart, Briefcase, DollarSign, Store, LayoutGrid, ArrowUpRight } from 'lucide-react';

type Category = "Semua" | "Life & Family" | "Career & Skill" | "Finance & Budget" | "UMKM Tools";

interface Template {
    id: number;
    title: string;
    description: string;
    price: string;
    category: Category;
    image: string; // Vertical aspect ratio
}

const templates: Template[] = [
    // Life & Family
    {
        id: 1,
        title: "Life Plan Anak",
        description: "Masa depan terencana",
        price: "Rp 35.000",
        category: "Life & Family",
        image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 2,
        title: "Ruang Bakat Anak",
        description: "Kembangkan potensi",
        price: "Rp 30.000",
        category: "Life & Family",
        image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 3,
        title: "Baby Planner",
        description: "Persiapan matang",
        price: "Rp 40.000",
        category: "Life & Family",
        image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 4,
        title: "Holiday Planner",
        description: "Liburan tanpa ribet",
        price: "Rp 25.000",
        category: "Life & Family",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 5,
        title: "Wedding Planner",
        description: "Pernikahan impian",
        price: "Rp 45.000",
        category: "Life & Family",
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 6,
        title: "Family Meal Plan",
        description: "Makan sehat keluarga",
        price: "Rp 30.000",
        category: "Life & Family",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 7,
        title: "Personal Meal Plan",
        description: "Diet lebih mudah",
        price: "Rp 25.000",
        category: "Life & Family",
        image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=600&h=800"
    },

    // Career & Skill
    {
        id: 8,
        title: "Ruang Karier",
        description: "Karier cemerlang",
        price: "Rp 40.000",
        category: "Career & Skill",
        image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 9,
        title: "Self Skill Mapping",
        description: "Kenali keahlianmu",
        price: "Rp 35.000",
        category: "Career & Skill",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 10,
        title: "Team Skill Mapping",
        description: "Tim lebih produktif",
        price: "Rp 45.000",
        category: "Career & Skill",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 11,
        title: "Goals Planner",
        description: "Capai target",
        price: "Rp 30.000",
        category: "Career & Skill",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 12,
        title: "Time Blocking",
        description: "Manajemen waktu",
        price: "Rp 25.000",
        category: "Career & Skill",
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600&h=800"
    },

    // Finance & Budget
    {
        id: 13,
        title: "Monthly Budget Plus",
        description: "Keuangan terkontrol",
        price: "Rp 35.000",
        category: "Finance & Budget",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 14,
        title: "Saving Planner",
        description: "Nabung konsisten",
        price: "Rp 30.000",
        category: "Finance & Budget",
        image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?auto=format&fit=crop&q=80&w=600&h=800"
    },
    {
        id: 15,
        title: "Umroh Planner",
        description: "Wujudkan ibadah",
        price: "Rp 40.000",
        category: "Finance & Budget",
        image: "https://images.unsplash.com/photo-1580418827493-f2b22c4f7ceb?auto=format&fit=crop&q=80&w=600&h=800"
    },

    // UMKM
    {
        id: 16,
        title: "Financial Tracker UMKM",
        description: "Bisnis lebih untung",
        price: "Rp 50.000",
        category: "UMKM Tools",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=800"
    },
];

const categories: { name: Category; icon: React.ReactNode }[] = [
    { name: "Semua", icon: <LayoutGrid size={14} /> },
    { name: "Life & Family", icon: <Heart size={14} /> },
    { name: "Career & Skill", icon: <Briefcase size={14} /> },
    { name: "Finance & Budget", icon: <DollarSign size={14} /> },
    { name: "UMKM Tools", icon: <Store size={14} /> },
];

export const AllTemplates: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<Category>("Semua");

    const filteredTemplates = activeCategory === "Semua" 
        ? templates 
        : templates.filter(t => t.category === activeCategory);

    return (
        <section id="all-templates" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="text-center mb-10">
                    <Reveal width="100%">
                        <h2 className="text-2xl md:text-4xl font-extrabold text-ezBlack mb-3">
                            Semua Template
                        </h2>
                        <p className="text-gray-500 font-medium text-sm md:text-base">
                            Pilih template yang sesuai dengan kebutuhanmu
                        </p>
                    </Reveal>
                </div>

                {/* Categories */}
                <div className="mb-10 overflow-x-auto pb-4 scrollbar-hide">
                    <Reveal width="100%">
                        <div className="flex justify-center min-w-max space-x-2 px-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat.name}
                                    onClick={() => setActiveCategory(cat.name)}
                                    className={`
                                        flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300
                                        ${activeCategory === cat.name 
                                            ? 'bg-ezYellow text-ezBlack shadow-md scale-105' 
                                            : 'bg-white text-gray-500 border border-gray-200 hover:border-ezYellow hover:text-ezBlack'}
                                    `}
                                >
                                    {cat.icon}
                                    <span>{cat.name}</span>
                                </button>
                            ))}
                        </div>
                    </Reveal>
                </div>

                {/* Grid - Modified for smaller, more uniform cards */}
                {/* Mobile: 2 cols, Tablet: 3 cols, Laptop: 4 cols, Desktop: 5 cols */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                    {filteredTemplates.map((template, index) => (
                        <Reveal key={template.id} delay={index % 5 * 0.05}>
                            <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden group flex flex-col h-full">
                                
                                {/* Vertical Image Container (Portrait) */}
                                <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
                                    <img 
                                        src={template.image} 
                                        alt={template.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Overlay on hover - simplified */}
                                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                {/* Content - Compact */}
                                <div className="p-4 flex flex-col flex-grow">
                                    <div className="mb-1">
                                        <span className="text-[9px] md:text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                                            {template.category === "UMKM Tools" ? "Bisnis" : template.category.split(' ')[0]}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-sm md:text-base text-ezBlack mb-1 leading-tight line-clamp-2">
                                        {template.title}
                                    </h3>
                                    {/* Hidden description on smallest screens to keep it compact, shown on larger */}
                                    <p className="text-gray-500 text-xs mb-3 line-clamp-2 hidden sm:block">
                                        {template.description}
                                    </p>
                                    
                                    <div className="mt-auto flex items-center justify-between pt-2">
                                        <span className="text-ezBlack font-bold text-sm md:text-base">
                                            {template.price}
                                        </span>
                                        <a 
                                            href="https://lynk.id/ezplan.id" 
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-8 h-8 rounded-full bg-gray-50 text-ezBlack flex items-center justify-center hover:bg-ezYellow transition-colors"
                                        >
                                            <ArrowUpRight size={14} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};
