import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ImpactSection({ impacts = [] }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    // Fallback to default if no impacts from database
    const displayImpacts = impacts.length > 0 ? impacts : [
        { id: 1, title: "Jaringan Desa Sejahtera", year: "2025", location: "Nusa Tenggara Timur", metric: "1,200+", metric_label: "Penerima Manfaat" },
        { id: 2, title: "Program Kesehatan Mental", year: "2024", location: "Jawa Tengah", metric: "850+", metric_label: "Peserta Aktif" },
        { id: 3, title: "Pelatihan Ekonomi Kreatif", year: "2024", location: "Sulawesi Selatan", metric: "500+", metric_label: "UMKM Terdampak" },
        { id: 4, title: "Festival Budaya Nusantara", year: "2023", location: "Multi-Region", metric: "10K+", metric_label: "Pengunjung" },
    ];

    return (
        <section id="impact" className="py-32 bg-titian-mist/30 relative overflow-hidden">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
                    <div>
                        <motion.span 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block text-titian-terracotta tracking-widest uppercase font-medium text-xs mb-4"
                        >
                            Jejak Karya
                        </motion.span>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-serif text-4xl md:text-5xl text-titian-charcoal"
                        >
                            Dampak yang <span className="italic text-titian-sage">terasa</span>.
                        </motion.h2>
                    </div>
                    <motion.a 
                        href="#"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="group flex items-center gap-2 text-titian-charcoal hover:text-titian-terracotta transition-colors mt-6 md:mt-0"
                    >
                        <span className="font-medium">Lihat Semua Portfolio</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                </div>

                {/* Impact Grid */}
                <motion.div 
                    ref={ref}
                    className="grid md:grid-cols-2 gap-6"
                >
                    {displayImpacts.map((item, index) => (
                        <motion.article
                            key={item.id || index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="group relative bg-titian-sand p-8 rounded-2xl border border-titian-mist hover:border-titian-terracotta/30 transition-all cursor-pointer overflow-hidden"
                        >
                            {/* Year Badge */}
                            <span className="inline-block text-titian-terracotta text-xs font-medium tracking-widest uppercase mb-4">
                                {item.year}
                            </span>
                            
                            <h3 className="font-serif text-2xl text-titian-charcoal mb-2 group-hover:text-titian-terracotta transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-titian-charcoal/60 text-sm mb-6">{item.location}</p>

                            {/* Metric */}
                            <div className="flex items-baseline gap-2 mt-auto">
                                <span className="font-serif text-4xl text-titian-sage">{item.metric}</span>
                                <span className="text-titian-charcoal/50 text-sm">{item.metric_label}</span>
                            </div>

                            {/* Hover Arrow */}
                            <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowRight className="w-5 h-5 text-titian-terracotta" />
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
