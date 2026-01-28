import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import Hero from '@/Components/Hero';
import WhySection from '@/Components/WhySection';
import ValuesSection from '@/Components/ValuesSection';
import PartnersSection from '@/Components/PartnersSection';
import EcosystemSection from '@/Components/EcosystemSection';
import ImpactSection from '@/Components/ImpactSection';
import TestimonialsSection from '@/Components/TestimonialsSection';
import TeamSection from '@/Components/TeamSection';
import ContactSection from '@/Components/ContactSection';
import ManifestoSection from '@/Components/ManifestoSection';

export default function Welcome({ settings, teamMembers, impacts, testimonials, partners }) {
    return (
        <AppLayout settings={settings}>
            <Head title="Beranda">
                <meta name="description" content={settings?.site_tagline || "Titian Nusantara - Membangun ekosistem kesejahteraan Indonesia."} />
                <meta property="og:title" content={settings?.site_name || "Titian Nusantara"} />
                <meta property="og:description" content={settings?.site_tagline || "Manusia sebagai pusat, keberagaman sebagai kekuatan."} />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#C07F5E" />
            </Head>
            
            <Hero />
            <PartnersSection partners={partners} />
            <WhySection />
            <ValuesSection />
            <EcosystemSection />
            <ImpactSection impacts={impacts} />
            <TestimonialsSection testimonials={testimonials} />
            <TeamSection teamMembers={teamMembers} />
            <ContactSection settings={settings} />
            <ManifestoSection />
        </AppLayout>
    );
}
