import React from 'react';
import { Instagram, Video, Linkedin, Globe } from 'lucide-react';
import { AppMode } from '../types';

interface FooterProps {
    mode?: AppMode;
}

export const Footer: React.FC<FooterProps> = ({ mode = 'ezplan' }) => {
    const isScale = mode === 'ezscale';
    
    // Configuration based on mode
    const brandColor = isScale ? 'text-blue-600' : 'text-yellow-500';
    const bgHoverColor = isScale ? 'hover:bg-blue-50 hover:text-blue-600' : 'hover:bg-pink-100 hover:text-pink-600';
    
    const content = isScale ? {
        brand: "Scale",
        tagline: "Data-Driven Business Problem Solver.",
        subTagline: "Powered by Synapse Data Works",
        copyright: "Synapse Data Works",
        instagramLink: "https://instagram.com/synapse.data", // Dummy link
        tiktokLink: "https://linkedin.com/company/synapse-data-works" // Using LinkedIn for business context
    } : {
        brand: "Plan",
        tagline: "Simplify your life, one sheet at a time.",
        subTagline: "",
        copyright: "EZPlan Indonesia",
        instagramLink: "https://instagram.com/ezplan.id",
        tiktokLink: "https://tiktok.com/@ezplan.id"
    };

    return (
        <footer className={`bg-white border-t border-gray-100 pt-12 pb-6 ${isScale ? 'border-t-4 border-t-blue-600' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                    <div className="mb-4 md:mb-0 text-center md:text-left">
                        <span className="text-2xl font-bold text-ezBlack">
                            EZ<span className={brandColor}>{content.brand}</span>
                        </span>
                        <p className="text-gray-500 text-sm mt-2">{content.tagline}</p>
                        {isScale && (
                            <p className="text-blue-600 text-xs font-bold mt-1">{content.subTagline}</p>
                        )}
                    </div>

                    <div className="flex space-x-6">
                        <a 
                            href={content.instagramLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 transition-colors ${isScale ? 'hover:bg-blue-50 hover:text-blue-600' : 'hover:bg-pink-100 hover:text-pink-600'}`}
                            aria-label="Social 1"
                        >
                            {isScale ? <Globe size={20} /> : <Instagram size={20} />}
                        </a>
                        <a 
                            href={content.tiktokLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 transition-colors ${isScale ? 'hover:bg-blue-50 hover:text-blue-700' : 'hover:bg-black hover:text-white'}`}
                            aria-label="Social 2"
                        >
                            {isScale ? <Linkedin size={20} /> : <Video size={20} />}
                        </a>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} {content.copyright}. All rights reserved.</p>
                    <div className="mt-2 md:mt-0 space-x-4">
                        <a href="#" className="hover:text-ezBlack">Privacy Policy</a>
                        <a href="#" className="hover:text-ezBlack">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};