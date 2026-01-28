import { Link } from '@inertiajs/react';

export default function SkipLinks() {
    return (
        <div className="sr-only focus-within:not-sr-only">
            <a 
                href="#main-content" 
                className="fixed top-4 left-4 z-[9999] bg-titian-charcoal text-titian-sand px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-titian-terracotta"
            >
                Langsung ke konten utama
            </a>
            <a 
                href="#contact" 
                className="fixed top-4 left-48 z-[9999] bg-titian-charcoal text-titian-sand px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-titian-terracotta"
            >
                Langsung ke kontak
            </a>
        </div>
    );
}
