import { useState } from 'react';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';
import ScrollProgress from '@/Components/ScrollProgress';
import CustomCursor from '@/Components/CustomCursor';
import Preloader from '@/Components/Preloader';
import SkipLinks from '@/Components/SkipLinks';
import { ThemeProvider } from '@/context/ThemeContext';
import { useAnalytics } from '@/hooks/useAnalytics';

export default function AppLayout({ children }) {
    const [isLoaded, setIsLoaded] = useState(false);
    
    // Initialize analytics tracking
    useAnalytics();

    return (
        <ThemeProvider>
            {/* Skip Links for Accessibility */}
            <SkipLinks />
            
            {/* Preloader - only on first load */}
            {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}
            
            {/* Custom Cursor - Desktop only */}
            <CustomCursor />
            
            {/* Scroll Progress Bar */}
            <ScrollProgress />
            
            <div className="min-h-screen bg-titian-sand font-sans text-titian-charcoal selection:bg-titian-terracotta selection:text-white">
                <Navbar />
                <main id="main-content" role="main" aria-label="Konten utama">
                    {children}
                </main>
                <Footer />
            </div>
        </ThemeProvider>
    );
}
