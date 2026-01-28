import { motion } from 'framer-motion';

export default function ManifestoSection() {
    return (
        <section className="py-40 bg-titian-mist/20 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5">
                <span className="font-serif text-[25vw] text-titian-charcoal select-none pointer-events-none">
                    ॐ
                </span>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-4xl mx-auto text-center"
                >
                    {/* Quote Mark */}
                    <motion.span 
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="block text-titian-terracotta/30 font-serif text-8xl leading-none mb-8"
                    >
                        "
                    </motion.span>

                    {/* Main Quote */}
                    <motion.blockquote 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="font-serif text-3xl md:text-4xl lg:text-5xl text-titian-charcoal leading-snug italic mb-12"
                    >
                        Kami bukan sekadar organisasi. <br className="hidden md:block" />
                        Kami adalah <span className="text-titian-terracotta not-italic font-bold">gerakan</span>. <br className="hidden md:block" />
                        Sebuah <span className="text-titian-sage not-italic">perjalanan bersama</span> <br className="hidden md:block" />
                        menuju Indonesia yang lebih adil, <br className="hidden md:block" />
                        bermakna, dan membumi.
                    </motion.blockquote>

                    {/* Divider */}
                    <motion.div 
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="w-24 h-[2px] bg-titian-gold mx-auto"
                    ></motion.div>
                </motion.div>
            </div>
        </section>
    );
}
