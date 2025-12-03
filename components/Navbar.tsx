
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowLeft } from 'lucide-react';
import { AppMode } from '../types';

interface NavbarProps {
    mode: AppMode;
    onHomeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ mode, onHomeClick }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Configuration based on mode
    const isPlan = mode === 'ezplan';
    const isScale = mode === 'ezscale';

    // Background Logic
    let navBgClass = 'bg-transparent py-6';
    if (isScrolled) {
        if (isScale) {
            navBgClass = 'bg-slate-900/95 backdrop-blur-sm shadow-md py-4 border-b border-white/10'; // Dark for EzScale
        } else {
            navBgClass = 'bg-white/95 backdrop-blur-sm shadow-sm py-4'; // Light for EzPlan
        }
    }

    // Text & Button Colors
    // For EzScale: Always White text (whether scrolled or not) for dark mode aesthetic
    // For EzPlan: Black text
    const textColorClass = isScale ? 'text-white' : 'text-ezBlack';
    const logoBg = isScale ? 'bg-blue-600' : 'bg-ezYellow';
    const logoText = isScale ? 'text-white' : 'text-ezBlack';
    const backButtonColor = isScale ? 'text-white/80 hover:text-white hover:bg-white/10' : 'text-gray-500 hover:text-ezBlack hover:bg-gray-100';
    
    // Button Logic
    const ctaButtonClass = isScale 
        ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-900/20' 
        : 'bg-ezYellow text-ezBlack hover:bg-yellow-400';

    // Mobile Menu Background
    // EzScale needs dark bg for mobile menu since text is white
    const mobileMenuBg = isScale ? 'bg-slate-900 border-t border-white/10 shadow-xl' : 'bg-white border-t border-gray-100 shadow-lg';
    const mobileLinkClass = isScale 
        ? 'text-slate-300 hover:bg-white/10 hover:text-white' 
        : 'text-ezBlack hover:bg-yellow-50';

    const navLinks = isPlan 
        ? [
            { name: 'Paket Hemat', id: 'products' },
            { name: 'Semua Template', id: 'all-templates' },
            { name: 'Testimoni', id: 'testimonials' },
            { name: 'Tentang', id: 'about' },
          ]
        : [
            { name: 'E-Learning', id: 'elearning' },
            { name: 'Bootcamp', id: 'bootcamp' },
            { name: 'Tools & Workshop', id: 'workshop' },
            { name: 'Coaching', id: 'coaching' },
            { name: 'About', id: 'about' },
          ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${navBgClass}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-10">
                    
                    {/* Left Side: Back Button & Logo */}
                    <div className="flex items-center gap-4">
                        {/* Back to Ecosystem Button */}
                        <button 
                            onClick={onHomeClick}
                            className={`p-2 rounded-full transition-colors group ${backButtonColor}`}
                            title="Kembali ke Ecosystem"
                        >
                            <ArrowLeft size={20} />
                        </button>

                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center cursor-pointer group" onClick={() => scrollToSection('home')}>
                            <div className={`w-10 h-10 ${logoBg} rounded-lg flex items-center justify-center mr-3 transition-transform group-hover:rotate-3`}>
                                <span className={`${logoText} font-bold text-lg`}>Ez</span>
                            </div>
                            <span className={`text-2xl font-bold tracking-tight ${textColorClass}`}>
                                {isPlan ? 'Ezplan' : 'EzScale'}
                            </span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-6 items-center">
                        {navLinks.map((link, index) => (
                            <button
                                key={index}
                                onClick={() => scrollToSection(link.id)}
                                className={`${textColorClass} opacity-90 hover:opacity-100 font-medium text-sm lg:text-base transition-colors ${isScale ? 'hover:text-blue-400' : 'hover:text-blue-500'}`}
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>

                    {/* CTA Button Desktop */}
                    <div className="hidden md:block">
                        <button
                            onClick={() => scrollToSection('contact')}
                            className={`${ctaButtonClass} px-6 py-2.5 rounded-full font-semibold transition-all shadow-sm hover:shadow-md active:scale-95`}
                        >
                            Hubungi Kami
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`${textColorClass} hover:opacity-80 focus:outline-none`}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className={`md:hidden absolute w-full left-0 top-full ${mobileMenuBg}`}>
                    <div className="px-4 pt-4 pb-6 space-y-3">
                        {navLinks.map((link, index) => (
                            <button
                                key={index}
                                onClick={() => scrollToSection(link.id)}
                                className={`block w-full text-left px-4 py-3 text-base font-medium rounded-xl transition-colors ${mobileLinkClass}`}
                            >
                                {link.name}
                            </button>
                        ))}
                        <button
                            onClick={() => scrollToSection('contact')}
                            className={`block w-full text-center ${ctaButtonClass} px-5 py-3 rounded-xl font-bold mt-4 shadow-sm`}
                        >
                            Hubungi Kami
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};
