import React from 'react';
import { Reveal } from '../utils/Reveal';

export const About: React.FC = () => {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <Reveal>
                            <img 
                                src="https://picsum.photos/600/400?grayscale&blur=2" 
                                alt="Tim EZPlan" 
                                className="rounded-2xl shadow-xl w-full object-cover"
                            />
                        </Reveal>
                    </div>
                    <div className="order-1 md:order-2">
                        <Reveal delay={0.2}>
                            <h2 className="text-3xl md:text-4xl font-bold text-ezBlack mb-6">
                                Tentang <span className="text-yellow-500">Kami</span>
                            </h2>
                            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                                EZPlan adalah brand lokal Indonesia yang berdedikasi untuk membantu keluarga, profesional muda, dan UMKM mengelola keuangan, waktu, dan kehidupan dengan sistem digital yang praktis.
                            </p>
                            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                                Kami percaya bahwa perencanaan yang baik tidak harus rumit. Dengan template Google Sheet yang kami desain sepenuh hati, kami ingin menghapus kekhawatiran Anda soal teknis, sehingga Anda bisa fokus pada hal yang benar-benar penting: <strong>Mencapai Tujuan Anda.</strong>
                            </p>
                            <div className="flex gap-4">
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-ezBlack">10k+</p>
                                    <p className="text-sm text-gray-500">Download</p>
                                </div>
                                <div className="w-px bg-gray-300 h-12"></div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-ezBlack">4.9</p>
                                    <p className="text-sm text-gray-500">Rating</p>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};