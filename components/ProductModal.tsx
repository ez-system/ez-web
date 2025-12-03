import React from 'react';
import { X, CheckCircle, ArrowRight } from 'lucide-react';

interface ProductDetail {
    title: string;
    price: string;
    description: string;
    features: string[];
    image?: string;
    ctaLink?: string;
}

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: ProductDetail | null;
}

export const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, product }) => {
    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                
                {/* Header */}
                <div className="bg-slate-900 p-6 text-white relative">
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                    <h3 className="text-2xl font-bold mb-1">{product.title}</h3>
                    <p className="text-blue-300 font-semibold text-xl">{product.price}</p>
                </div>

                {/* Body */}
                <div className="p-8">
                    <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                        {product.description}
                    </p>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8">
                        <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <span className="w-1 h-6 bg-blue-600 rounded-full"></span>
                            Apa yang Anda dapatkan:
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {product.features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-2 text-slate-700 text-sm">
                                    <CheckCircle size={16} className="text-blue-500 mt-0.5 shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex justify-end gap-3">
                        <button 
                            onClick={onClose}
                            className="px-6 py-3 rounded-lg font-medium text-slate-500 hover:bg-slate-100 transition-colors"
                        >
                            Tutup
                        </button>
                        <button className="px-8 py-3 rounded-lg font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-500/20">
                            Daftar Sekarang <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};