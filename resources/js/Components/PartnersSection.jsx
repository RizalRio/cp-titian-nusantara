import { motion } from 'framer-motion';

export default function PartnersSection({ partners = [] }) {
    // Fallback to default if no partners from database
    const displayPartners = partners.length > 0 ? partners : [
        { id: 1, name: "Kementerian Sosial RI", abbreviation: "KEMENSOS" },
        { id: 2, name: "UNICEF Indonesia", abbreviation: "UNICEF" },
        { id: 3, name: "World Bank", abbreviation: "WB" },
        { id: 4, name: "Ford Foundation", abbreviation: "FF" },
        { id: 5, name: "Yayasan Hasanah", abbreviation: "YH" },
        { id: 6, name: "Bank Mandiri", abbreviation: "BM" },
    ];

    return (
        <section className="py-20 bg-titian-sand border-y border-titian-mist/50">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-titian-charcoal/40 tracking-widest uppercase font-medium text-xs">
                        Dipercaya Oleh
                    </span>
                </motion.div>

                {/* Logo Grid */}
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
                    {displayPartners.map((partner, index) => (
                        <motion.div
                            key={partner.id || index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            {partner.logo ? (
                                <img 
                                    src={`/storage/${partner.logo}`} 
                                    alt={partner.name}
                                    className="w-24 h-12 md:w-32 md:h-16 object-contain grayscale hover:grayscale-0 transition-all"
                                />
                            ) : (
                                <div className="w-24 h-12 md:w-32 md:h-16 bg-titian-mist/50 rounded-lg flex items-center justify-center group-hover:bg-titian-terracotta/10 transition-colors">
                                    <span className="text-titian-charcoal/30 font-serif text-lg md:text-xl font-bold group-hover:text-titian-terracotta/50 transition-colors">
                                        {partner.abbreviation || partner.name?.substring(0, 2)}
                                    </span>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
