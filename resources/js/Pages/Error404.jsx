import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Error404() {
    return (
        <AppLayout>
            <Head title="Halaman Tidak Ditemukan" />
            
            <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute inset-0 flex items-center justify-center opacity-5">
                    <span className="font-serif text-[40vw] text-titian-charcoal select-none pointer-events-none">
                        404
                    </span>
                </div>

                <div className="container mx-auto px-6 text-center relative z-10">
                    <span className="text-titian-terracotta tracking-widest uppercase font-medium text-xs mb-4 block">
                        Halaman Tidak Ditemukan
                    </span>
                    <h1 className="font-serif text-5xl md:text-6xl text-titian-charcoal mb-6">
                        Sepertinya Anda <span className="italic text-titian-sage">tersesat</span>.
                    </h1>
                    <p className="text-titian-charcoal/70 text-lg max-w-md mx-auto mb-10">
                        Halaman yang Anda cari tidak ada atau telah dipindahkan. Mari kembali ke perjalanan utama.
                    </p>
                    <a 
                        href="/" 
                        className="inline-flex items-center gap-2 px-8 py-4 bg-titian-charcoal text-titian-sand rounded-full font-medium hover:bg-titian-charcoal/90 transition-colors"
                    >
                        <span>←</span>
                        <span>Kembali ke Beranda</span>
                    </a>
                </div>
            </section>
        </AppLayout>
    );
}
