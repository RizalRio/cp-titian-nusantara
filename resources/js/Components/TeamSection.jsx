import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';

export default function TeamSection({ teamMembers = [] }) {
    // Fallback to default if no team members from database
    const displayTeam = teamMembers.length > 0 ? teamMembers : [
        { id: 1, name: "Rina Wijaya", role: "Founder & CEO", quote: "Perubahan dimulai dari langkah kecil yang konsisten." },
        { id: 2, name: "Budi Santoso", role: "Chief Impact Officer", quote: "Dampak nyata lahir dari kolaborasi yang tulus." },
        { id: 3, name: "Maya Kusuma", role: "Head of Programs", quote: "Setiap individu punya potensi untuk berkontribusi." },
        { id: 4, name: "Andi Pratama", role: "Community Lead", quote: "Komunitas kuat dibangun dari kepercayaan." },
    ];

    return (
        <section id="team" className="py-32 bg-titian-sand relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-titian-sage/5 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.span 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block text-titian-terracotta tracking-widest uppercase font-medium text-xs mb-4"
                    >
                        Tim Kami
                    </motion.span>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-5xl text-titian-charcoal"
                    >
                        Orang-orang di balik <span className="italic text-titian-sage">perjalanan</span>.
                    </motion.h2>
                </div>

                {/* Team Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {displayTeam.map((member, index) => (
                        <motion.div
                            key={member.id || index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="relative mb-6 overflow-hidden rounded-2xl aspect-[3/4] bg-titian-mist">
                                {member.image ? (
                                    <img 
                                        src={`/storage/${member.image}`} 
                                        alt={member.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-titian-sage/20 to-titian-terracotta/20">
                                        <span className="text-6xl font-serif text-titian-charcoal/20">
                                            {member.name?.charAt(0)}
                                        </span>
                                    </div>
                                )}
                                
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-titian-charcoal/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <div className="text-titian-sand">
                                        <p className="text-sm italic mb-4">"{member.quote}"</p>
                                        <div className="flex gap-3">
                                            {member.linkedin && (
                                                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-titian-terracotta transition-colors" aria-label={`LinkedIn ${member.name}`}>
                                                    <Linkedin className="w-5 h-5" />
                                                </a>
                                            )}
                                            {member.email && (
                                                <a href={`mailto:${member.email}`} className="hover:text-titian-terracotta transition-colors" aria-label={`Email ${member.name}`}>
                                                    <Mail className="w-5 h-5" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <h3 className="font-serif text-xl text-titian-charcoal mb-1">{member.name}</h3>
                            <p className="text-titian-charcoal/60 text-sm">{member.role}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
