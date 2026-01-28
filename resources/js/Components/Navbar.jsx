import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '@/Components/ThemeToggle';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Tentang Kami', href: '#why' },
        { name: 'Nilai Inti', href: '#values' },
        { name: 'Ekosistem', href: '#ecosystem' },
        { name: 'Jejak Karya', href: '#impact' },
        { name: 'Tim', href: '#team' },
        { name: 'Kontak', href: '#contact' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? 'py-4 bg-titian-sand/80 backdrop-blur-md shadow-sm' : 'py-6 bg-transparent'
            }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="font-serif text-2xl font-bold text-titian-terracotta tracking-tight">
                    Titian Nusantara.
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-titian-charcoal hover:text-titian-terracotta transition-colors font-medium text-sm tracking-wide"
                        >
                            {link.name}
                        </a>
                    ))}
                    <ThemeToggle />
                    <button className="bg-titian-terracotta text-titian-sand px-5 py-2 rounded-full font-medium hover:bg-titian-terracotta/90 transition-colors">
                        Bergabung
                    </button>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-titian-charcoal"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-titian-sand border-t border-titian-mist overflow-hidden"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-titian-charcoal hover:text-titian-terracotta font-medium text-lg"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <button className="bg-titian-terracotta text-titian-sand px-5 py-3 rounded-lg font-medium w-full">
                                Bergabung
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
