import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Scale, Mountain, Leaf } from 'lucide-react';

const values = [
    {
        icon: Sparkles,
        title: "Bermakna",
        description: "Setiap langkah memiliki tujuan. Kami hadir untuk menciptakan dampak yang sungguh-sungguh terasa.",
        color: "titian-gold"
    },
    {
        icon: Scale,
        title: "Adil",
        description: "Keseimbangan adalah kunci. Kami membangun ruang di mana setiap suara didengar dan dihargai.",
        color: "titian-terracotta"
    },
    {
        icon: Mountain,
        title: "Membumi",
        description: "Berakar pada realita, berpijak pada kebutuhan nyata masyarakat Nusantara.",
        color: "titian-charcoal"
    },
    {
        icon: Leaf,
        title: "Berkelanjutan",
        description: "Menatap jauh ke depan. Membangun warisan yang melampaui generasi.",
        color: "titian-sage"
    }
];

export default function ValuesSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <section id="values" className="py-32 bg-titian-mist/30 relative">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.span 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block text-titian-terracotta tracking-widest uppercase font-medium text-xs mb-4"
                    >
                        Nilai Inti
                    </motion.span>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-5xl text-titian-charcoal"
                    >
                        Empat pilar <span className="italic text-titian-sage">perjalanan</span> kami.
                    </motion.h2>
                </div>

                {/* Values Grid */}
                <motion.div 
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {values.map((value) => (
                        <motion.div
                            key={value.title}
                            variants={cardVariants}
                            className="group bg-titian-sand p-8 rounded-2xl border border-titian-mist hover:border-titian-terracotta/30 transition-all duration-300 hover:shadow-xl hover:shadow-titian-charcoal/5"
                        >
                            <div className={`w-14 h-14 rounded-xl bg-${value.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                <value.icon className={`w-7 h-7 text-${value.color}`} strokeWidth={1.5} />
                            </div>
                            <h3 className="font-serif text-2xl text-titian-charcoal mb-3">{value.title}</h3>
                            <p className="text-titian-charcoal/70 leading-relaxed text-sm">{value.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
