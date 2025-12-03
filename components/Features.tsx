import React from 'react';
import { CheckCircle, Zap, DollarSign } from 'lucide-react';
import { Reveal } from '../utils/Reveal';

export const Features: React.FC = () => {
    const features = [
        {
            icon: <Zap size={40} className="text-yellow-600" />,
            title: "Praktis & Mudah",
            description: "Format Google Sheet yang familiar. Tidak perlu install software tambahan, bisa diakses dari HP atau Laptop."
        },
        {
            icon: <CheckCircle size={40} className="text-yellow-600" />,
            title: "Fleksibel",
            description: "Template 100% bisa diedit sesuai kebutuhanmu. Ubah warna, kategori, atau rumus sesuka hati."
        },
        {
            icon: <DollarSign size={40} className="text-yellow-600" />,
            title: "Hemat Biaya",
            description: "Cukup sekali bayar untuk akses seumur hidup. Tidak ada biaya langganan bulanan yang memberatkan."
        }
    ];

    return (
        <section id="features" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <Reveal width="100%">
                        <h2 className="text-3xl md:text-4xl font-bold text-ezBlack mb-4">Kenapa Pilih EZPlan?</h2>
                        <div className="h-1 w-20 bg-ezYellow mx-auto rounded-full"></div>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <Reveal key={index} delay={index * 0.2}>
                            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300 border border-transparent hover:border-yellow-200 h-full flex flex-col items-center text-center">
                                <div className="bg-yellow-100 p-4 rounded-full mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-ezBlack mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};