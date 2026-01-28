import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Users, BookOpen, Globe } from 'lucide-react';

const services = [
    {
        icon: Heart,
        title: "Wellbeing Program",
        description: "Menempatkan kesejahteraan holistik sebagai fondasi."
    },
    {
        icon: Users,
        title: "Community Building",
        description: "Membangun jaringan komunitas yang saling mendukung."
    },
    {
        icon: BookOpen,
        title: "Education & Training",
        description: "Pengembangan kapasitas melalui edukasi berkualitas."
    },
    {
        icon: Globe,
        title: "Sustainable Impact",
        description: "Dampak jangka panjang dengan pendekatan berkelanjutan."
    }
];

export default function EcosystemSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="ecosystem" className="py-32 bg-titian-charcoal text-titian-sand relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-titian-sage/5 rounded-full blur-[150px]"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-titian-terracotta/5 rounded-full blur-[120px]"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block text-titian-gold tracking-widest uppercase font-medium text-xs mb-6">
                            Ekosistem & Layanan
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-titian-sand leading-tight mb-8">
                            Wellbeing <br />
                            <span className="italic text-titian-sage">Nusantara</span> Project.
                        </h2>
                        <p className="text-titian-mist/80 text-lg leading-relaxed mb-8 max-w-lg">
                            Proyek unggulan kami yang mengintegrasikan kesejahteraan mental, komunitas yang kuat, dan pemberdayaan berkelanjutan dalam satu ekosistem yang saling terhubung.
                        </p>
                        <a 
                            href="#impact" 
                            className="inline-flex items-center gap-2 text-titian-terracotta hover:text-titian-gold transition-colors font-medium"
                        >
                            <span>Lihat Dampak Kami</span>
                            <span className="text-xl">→</span>
                        </a>
                    </motion.div>

                    {/* Right Services Grid */}
                    <motion.div 
                        ref={ref}
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                                className="bg-titian-sand/5 backdrop-blur-sm border border-titian-sand/10 rounded-xl p-6 hover:bg-titian-sand/10 hover:border-titian-sage/30 transition-all group"
                            >
                                <service.icon className="w-8 h-8 text-titian-sage mb-4 group-hover:text-titian-gold transition-colors" strokeWidth={1.5} />
                                <h3 className="font-serif text-xl text-titian-sand mb-2">{service.title}</h3>
                                <p className="text-titian-mist/60 text-sm">{service.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
