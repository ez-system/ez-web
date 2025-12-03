import React from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { Features } from './Features';
import { Products } from './Products';
import { AllTemplates } from './AllTemplates';
import { Testimonials } from './Testimonials';
import { About } from './About';
import { Contact } from './Contact';
import { Footer } from './Footer';

interface EzPlanProps {
    onBack: () => void;
}

export const EzPlan: React.FC<EzPlanProps> = ({ onBack }) => {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar mode="ezplan" onHomeClick={onBack} />
            <main>
                <Hero />
                <Products />
                <AllTemplates />
                <Features />
                <Testimonials />
                <About />
                <Contact />
            </main>
            <Footer mode="ezplan" />
        </div>
    );
};