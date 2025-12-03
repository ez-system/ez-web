import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { Reveal } from '../utils/Reveal';

export const Contact: React.FC = () => {
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('submitting');
        // Simulate sending
        setTimeout(() => {
            setFormStatus('success');
            // Reset after 3 seconds
            setTimeout(() => setFormStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-20 bg-ezBlack text-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <Reveal width="100%">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-ezYellow">Hubungi Kami</h2>
                    <p className="text-gray-400 mb-12">Punya pertanyaan tentang template kami? Atau butuh custom request?</p>
                </Reveal>

                <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                    <form onSubmit={handleSubmit} className="space-y-6 text-left">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-gray-300">Nama Lengkap</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    required
                                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-ezYellow focus:ring-1 focus:ring-ezYellow transition-colors"
                                    placeholder="Nama Anda"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    required
                                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-ezYellow focus:ring-1 focus:ring-ezYellow transition-colors"
                                    placeholder="email@anda.com"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-gray-300">Pesan</label>
                            <textarea 
                                id="message" 
                                rows={4} 
                                required
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-ezYellow focus:ring-1 focus:ring-ezYellow transition-colors"
                                placeholder="Tulis pesan Anda di sini..."
                            ></textarea>
                        </div>
                        
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4">
                            <div className="flex items-center gap-2 text-gray-400">
                                <Mail size={20} className="text-ezYellow" />
                                <span>halo@ezplan.id</span>
                            </div>
                            
                            <button 
                                type="submit" 
                                disabled={formStatus === 'submitting'}
                                className={`
                                    px-8 py-3 rounded-lg font-bold flex items-center gap-2 transition-all
                                    ${formStatus === 'success' ? 'bg-green-500 text-white' : 'bg-ezYellow text-ezBlack hover:bg-yellow-400'}
                                    ${formStatus === 'submitting' ? 'opacity-70 cursor-not-allowed' : ''}
                                `}
                            >
                                {formStatus === 'submitting' ? 'Mengirim...' : formStatus === 'success' ? 'Terkirim!' : 'Kirim Pesan'}
                                {formStatus === 'idle' && <Send size={18} />}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};