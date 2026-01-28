import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { MapPin, Phone, Mail, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function ContactSection() {
    const { flash } = usePage().props;
    const [submitted, setSubmitted] = useState(false);
    
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: 'Kolaborasi Program',
        message: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/contact', {
            preserveScroll: true,
            onSuccess: () => {
                setSubmitted(true);
                reset();
            },
        });
    };

    return (
        <section id="contact" className="py-32 bg-titian-mist/30 relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-titian-terracotta/5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Left - Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block text-titian-terracotta tracking-widest uppercase font-medium text-xs mb-4">
                            Kontak
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl text-titian-charcoal mb-6">
                            Mari <span className="italic text-titian-sage">berjalan</span> bersama.
                        </h2>
                        <p className="text-titian-charcoal/70 text-lg leading-relaxed mb-10 max-w-md">
                            Punya ide kolaborasi atau ingin tahu lebih lanjut tentang program kami? Kami senang mendengar dari Anda.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-titian-sage/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                                    <MapPin className="w-5 h-5 text-titian-sage" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-titian-charcoal mb-1">Alamat</h4>
                                    <p className="text-titian-charcoal/60 text-sm">
                                        Jl. Harmoni No. 45, Jakarta Pusat<br />
                                        Indonesia 10130
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-titian-terracotta/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                                    <Mail className="w-5 h-5 text-titian-terracotta" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-titian-charcoal mb-1">Email</h4>
                                    <a href="mailto:halo@titiannusantara.id" className="text-titian-charcoal/60 text-sm hover:text-titian-terracotta transition-colors">
                                        halo@titiannusantara.id
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-titian-gold/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                                    <Phone className="w-5 h-5 text-titian-gold" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-titian-charcoal mb-1">Telepon</h4>
                                    <a href="tel:+6221123456" className="text-titian-charcoal/60 text-sm hover:text-titian-terracotta transition-colors">
                                        +62 21 123 456
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="bg-titian-sand p-8 md:p-10 rounded-2xl border border-titian-mist">
                            {!submitted ? (
                                <form onSubmit={handleSubmit} className="space-y-6" aria-label="Form kontak">
                                    {/* Flash Messages */}
                                    {flash?.error && (
                                        <div className="flex items-center gap-2 p-4 bg-red-50 text-red-700 rounded-xl" role="alert">
                                            <AlertCircle className="w-5 h-5" />
                                            <span>{flash.error}</span>
                                        </div>
                                    )}

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-titian-charcoal mb-2">
                                                Nama <span className="text-titian-terracotta">*</span>
                                            </label>
                                            <input 
                                                type="text" 
                                                id="name"
                                                value={data.name}
                                                onChange={e => setData('name', e.target.value)}
                                                className={`w-full px-4 py-3 bg-titian-mist/50 border rounded-xl text-titian-charcoal placeholder:text-titian-charcoal/40 focus:outline-none focus:border-titian-terracotta/50 focus:ring-2 focus:ring-titian-terracotta/10 transition-all ${errors.name ? 'border-red-500' : 'border-titian-mist'}`}
                                                placeholder="Nama lengkap"
                                                aria-required="true"
                                                aria-invalid={!!errors.name}
                                            />
                                            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-titian-charcoal mb-2">
                                                Email <span className="text-titian-terracotta">*</span>
                                            </label>
                                            <input 
                                                type="email" 
                                                id="email"
                                                value={data.email}
                                                onChange={e => setData('email', e.target.value)}
                                                className={`w-full px-4 py-3 bg-titian-mist/50 border rounded-xl text-titian-charcoal placeholder:text-titian-charcoal/40 focus:outline-none focus:border-titian-terracotta/50 focus:ring-2 focus:ring-titian-terracotta/10 transition-all ${errors.email ? 'border-red-500' : 'border-titian-mist'}`}
                                                placeholder="email@example.com"
                                                aria-required="true"
                                                aria-invalid={!!errors.email}
                                            />
                                            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-titian-charcoal mb-2">Subjek</label>
                                        <select 
                                            id="subject"
                                            value={data.subject}
                                            onChange={e => setData('subject', e.target.value)}
                                            className="w-full px-4 py-3 bg-titian-mist/50 border border-titian-mist rounded-xl text-titian-charcoal focus:outline-none focus:border-titian-terracotta/50 focus:ring-2 focus:ring-titian-terracotta/10 transition-all"
                                        >
                                            <option>Kolaborasi Program</option>
                                            <option>Partnership</option>
                                            <option>Media & Press</option>
                                            <option>Lainnya</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-titian-charcoal mb-2">
                                            Pesan <span className="text-titian-terracotta">*</span>
                                        </label>
                                        <textarea 
                                            id="message"
                                            rows={4}
                                            value={data.message}
                                            onChange={e => setData('message', e.target.value)}
                                            className={`w-full px-4 py-3 bg-titian-mist/50 border rounded-xl text-titian-charcoal placeholder:text-titian-charcoal/40 focus:outline-none focus:border-titian-terracotta/50 focus:ring-2 focus:ring-titian-terracotta/10 transition-all resize-none ${errors.message ? 'border-red-500' : 'border-titian-mist'}`}
                                            placeholder="Ceritakan ide atau pertanyaan Anda..."
                                            aria-required="true"
                                            aria-invalid={!!errors.message}
                                        ></textarea>
                                        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                                    </div>

                                    <button 
                                        type="submit"
                                        disabled={processing}
                                        className="w-full py-4 bg-titian-charcoal text-titian-sand rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-titian-charcoal/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                                    >
                                        {processing ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>Mengirim...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Kirim Pesan</span>
                                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            ) : (
                                <div className="text-center py-12" role="status" aria-live="polite">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", duration: 0.5 }}
                                    >
                                        <CheckCircle className="w-16 h-16 text-titian-sage mx-auto mb-6" aria-hidden="true" />
                                    </motion.div>
                                    <h3 className="font-serif text-2xl text-titian-charcoal mb-2">Pesan Terkirim!</h3>
                                    <p className="text-titian-charcoal/60">Kami akan segera menghubungi Anda.</p>
                                    <button 
                                        onClick={() => setSubmitted(false)}
                                        className="mt-6 text-titian-terracotta hover:underline"
                                    >
                                        Kirim pesan lagi
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
