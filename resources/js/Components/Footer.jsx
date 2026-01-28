import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
    const socialLinks = [
        { name: 'Instagram', href: 'https://instagram.com/titiannusantara', label: 'Kunjungi Instagram Titian Nusantara' },
        { name: 'LinkedIn', href: 'https://linkedin.com/company/titiannusantara', label: 'Kunjungi LinkedIn Titian Nusantara' },
    ];

    return (
        <footer className="bg-titian-charcoal text-titian-sand py-20 relative overflow-hidden" id="footer" role="contentinfo" aria-label="Footer">
            {/* Decorative Element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-titian-terracotta/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-20">
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-4xl md:text-6xl mb-6 leading-tight text-titian-sand">
                            Mari berjalan <br/> <span className="text-titian-terracotta">bersama.</span>
                        </h2>
                        <p className="text-titian-mist/80 text-xl font-light max-w-lg">
                            Membangun ekosistem yang menempatkan manusia sebagai pusat, keberagaman sebagai kekuatan, dan perjalanan sebagai makna.
                        </p>
                    </div>
                    <div>
                        <a 
                            href="mailto:halo@titiannusantara.id" 
                            className="group inline-flex items-center space-x-3 text-2xl font-medium text-titian-sand hover:text-titian-terracotta transition-colors"
                            aria-label="Kirim email untuk mulai kolaborasi"
                        >
                            <span>Mulai Kolaborasi</span>
                            <ArrowUpRight className="w-8 h-8 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div className="border-t border-titian-sand/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-titian-mist/60 font-sans">
                    <p>&copy; {new Date().getFullYear()} Titian Nusantara. Hak Cipta Dilindungi.</p>
                    <nav className="flex space-x-8 mt-6 md:mt-0" aria-label="Tautan sosial media">
                        {socialLinks.map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-titian-terracotta transition-colors uppercase tracking-wider text-xs"
                                aria-label={link.label}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a href="#" className="hover:text-titian-terracotta transition-colors uppercase tracking-wider text-xs">Privacy Policy</a>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
