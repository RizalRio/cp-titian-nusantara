import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function WhySection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section id="why" className="py-32 bg-titian-sand relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-titian-sage/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-titian-terracotta/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div 
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="max-w-4xl mx-auto"
                >
                    {/* Section Label */}
                    <motion.span 
                        variants={itemVariants}
                        className="inline-block text-titian-terracotta tracking-widest uppercase font-medium text-xs mb-6"
                    >
                        Mengapa Titian Nusantara?
                    </motion.span>

                    {/* Main Headline */}
                    <motion.h2 
                        variants={itemVariants}
                        className="font-serif text-4xl md:text-5xl lg:text-6xl text-titian-charcoal leading-tight mb-10"
                    >
                        Dari <span className="italic text-titian-terracotta">Mitra</span> ke <span className="italic text-titian-terracotta">Titian</span>. <br className="hidden md:block" />
                        Sebuah perjalanan baru.
                    </motion.h2>

                    {/* Philosophy Text */}
                    <motion.div variants={itemVariants} className="space-y-6 text-lg md:text-xl text-titian-charcoal/80 leading-relaxed">
                        <p>
                            <strong className="text-titian-charcoal">Titian</strong> berarti jembatan — penghubung antara mimpi dan realita, antara satu manusia dengan manusia lainnya. Ia bukan sekadar nama, melainkan sebuah <em className="text-titian-sage">komitmen</em>.
                        </p>
                        <p>
                            <strong className="text-titian-charcoal">Nusantara</strong> adalah rumah kita, dengan segala warna, suara, dan ceritanya. Sebuah bentangan luas yang menyatukan keberagaman.
                        </p>
                    </motion.div>

                    {/* Core Philosophy Quote */}
                    <motion.blockquote 
                        variants={itemVariants}
                        className="mt-16 p-8 border-l-4 border-titian-gold bg-titian-mist/30 rounded-r-lg"
                    >
                        <p className="font-serif text-2xl md:text-3xl italic text-titian-charcoal leading-snug">
                            "Manusia sebagai pusat, keberagaman sebagai kekuatan, dan perjalanan sebagai makna."
                        </p>
                        <footer className="mt-4 text-sm font-sans text-titian-charcoal/60 uppercase tracking-widest">
                            — Filosofi Inti
                        </footer>
                    </motion.blockquote>
                </motion.div>
            </div>
        </section>
    );
}
