import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Organic Background Shapes - Representing Diversity */}
            <motion.div style={{ y: yBackground }} className="absolute inset-0 z-0 w-full h-full">
                {/* Shape 1 - Sage (Nature) */}
                <motion.div 
                    animate={{ x: [0, 30, 0], y: [0, -40, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[10%] left-[10%] w-[30vh] h-[30vh] md:w-[500px] md:h-[500px] bg-titian-sage/20 rounded-full blur-[80px]"
                />
                
                {/* Shape 2 - Terracotta (Humanity) */}
                <motion.div 
                    animate={{ x: [0, -50, 0], y: [0, 30, 0], rotate: [0, -15, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute bottom-[20%] right-[5%] w-[40vh] h-[40vh] md:w-[600px] md:h-[600px] bg-titian-terracotta/15 rounded-full blur-[100px]"
                />

                {/* Shape 3 - Gold (Value/Spirit) */}
                <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 5 }}
                    className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[20vh] h-[20vh] md:w-[400px] md:h-[400px] bg-titian-gold/10 rounded-full blur-[90px]"
                />
            </motion.div>

            {/* Content Container */}
            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div style={{ opacity: opacityText }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="mb-6 flex flex-col items-center"
                    >
                         <span className="inline-block py-1 px-3 border border-titian-terracotta/30 rounded-full text-titian-terracotta text-xs md:text-sm font-medium tracking-widest uppercase mb-6 bg-titian-sand/50 backdrop-blur-sm">
                            Mitra Indonesia Reborn
                        </span>
                    </motion.div>

                    <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl text-titian-charcoal leading-[0.9] tracking-tight mb-8">
                        <motion.span 
                            initial={{ opacity: 0, y: 50 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                            className="block"
                        >
                            Titian
                        </motion.span>
                        <motion.span 
                            initial={{ opacity: 0, y: 50 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                            className="block italic text-titian-terracotta"
                        >
                            Nusantara.
                        </motion.span>
                    </h1>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="font-sans text-lg md:text-2xl text-titian-charcoal/70 max-w-2xl mx-auto leading-relaxed mb-12"
                    >
                        Manusia sebagai pusat, keberagaman sebagai kekuatan, dan perjalanan sebagai makna.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1 }}
                    >
                        <a 
                            href="#why" 
                            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-titian-charcoal text-titian-sand rounded-full text-sm font-medium transition-all hover:bg-titian-charcoal/90 overflow-hidden"
                        >
                            <span className="relative z-10">Jelajahi Perjalanan</span>
                            {/* Simple line animation on hover */}
                            <motion.div 
                                className="w-10 h-[1px] bg-titian-sand/50"
                                initial={{ width: 0 }}
                                whileHover={{ width: 40 }}
                            />
                        </a>
                    </motion.div>
                </motion.div>
            </div>
            
            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-titian-charcoal/40"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-titian-charcoal/30 to-transparent"></div>
            </motion.div>
        </section>
    );
}
