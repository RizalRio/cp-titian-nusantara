import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function TestimonialsSection({ testimonials = [] }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [current, setCurrent] = useState(0);

    // Fallback to default if no testimonials from database
    const displayTestimonials = testimonials.length > 0 ? testimonials : [
        { id: 1, quote: "Titian Nusantara membawa pendekatan yang sangat berbeda. Mereka benar-benar mendengarkan dan memahami kebutuhan komunitas kami.", name: "Ibu Sari Dewi", role: "Kepala Desa, Nusa Tenggara Timur", program: "Jaringan Desa Sejahtera" },
        { id: 2, quote: "Program kesehatan mental yang mereka fasilitasi telah mengubah cara pandang masyarakat kami tentang wellbeing.", name: "Bapak Andi Wijaya", role: "Tokoh Masyarakat, Jawa Tengah", program: "Program Kesehatan Mental Komunitas" },
        { id: 3, quote: "Kolaborasi dengan Titian Nusantara adalah salah satu keputusan terbaik kami. Impact-nya terasa nyata.", name: "Dr. Maya Kusuma", role: "Direktur, Yayasan Harapan Bangsa", program: "Partnership Program" },
    ];

    const next = () => setCurrent((prev) => (prev + 1) % displayTestimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + displayTestimonials.length) % displayTestimonials.length);

    if (displayTestimonials.length === 0) return null;

    return (
        <section className="py-32 bg-titian-charcoal text-titian-sand relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-titian-terracotta/5 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.span 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block text-titian-gold tracking-widest uppercase font-medium text-xs mb-4"
                    >
                        Testimoni
                    </motion.span>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-5xl text-titian-sand"
                    >
                        Suara dari <span className="italic text-titian-sage">perjalanan</span>.
                    </motion.h2>
                </div>

                {/* Testimonial Carousel */}
                <motion.div 
                    ref={ref}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="relative">
                        {/* Quote Icon */}
                        <Quote className="absolute -top-8 left-0 w-16 h-16 text-titian-terracotta/20" />

                        {/* Testimonial Content */}
                        <div className="min-h-[250px] flex items-center">
                            <motion.div
                                key={current}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5 }}
                                className="text-center px-8"
                            >
                                <p className="font-serif text-2xl md:text-3xl text-titian-sand leading-relaxed italic mb-8">
                                    "{displayTestimonials[current].quote}"
                                </p>
                                <div>
                                    <p className="font-medium text-titian-sand text-lg">{displayTestimonials[current].name}</p>
                                    <p className="text-titian-mist/60 text-sm">{displayTestimonials[current].role}</p>
                                    {displayTestimonials[current].program && (
                                        <p className="text-titian-terracotta text-xs mt-2 uppercase tracking-wider">{displayTestimonials[current].program}</p>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                        {/* Navigation */}
                        <div className="flex justify-center items-center gap-6 mt-8">
                            <button 
                                onClick={prev}
                                className="w-12 h-12 rounded-full border border-titian-sand/20 flex items-center justify-center hover:bg-titian-sand/10 transition-colors"
                                aria-label="Testimoni sebelumnya"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>

                            {/* Dots */}
                            <div className="flex gap-2">
                                {displayTestimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrent(index)}
                                        className={`w-2 h-2 rounded-full transition-all ${
                                            current === index ? 'bg-titian-terracotta w-6' : 'bg-titian-sand/30'
                                        }`}
                                        aria-label={`Testimoni ${index + 1}`}
                                    />
                                ))}
                            </div>

                            <button 
                                onClick={next}
                                className="w-12 h-12 rounded-full border border-titian-sand/20 flex items-center justify-center hover:bg-titian-sand/10 transition-colors"
                                aria-label="Testimoni selanjutnya"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
