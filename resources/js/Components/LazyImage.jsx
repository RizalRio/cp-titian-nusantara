import { useState } from 'react';
import { motion } from 'framer-motion';

export default function LazyImage({ 
    src, 
    alt, 
    className = '', 
    placeholderColor = 'bg-titian-mist',
    ...props 
}) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    return (
        <div className={`relative overflow-hidden ${className}`} {...props}>
            {/* Placeholder */}
            {!isLoaded && !hasError && (
                <div className={`absolute inset-0 ${placeholderColor} animate-pulse`} />
            )}
            
            {/* Error State */}
            {hasError && (
                <div className="absolute inset-0 bg-titian-mist flex items-center justify-center">
                    <span className="text-titian-charcoal/40 text-sm">Gagal memuat gambar</span>
                </div>
            )}
            
            {/* Image */}
            <motion.img
                src={src}
                alt={alt}
                loading="lazy"
                onLoad={() => setIsLoaded(true)}
                onError={() => setHasError(true)}
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className={`w-full h-full object-cover ${isLoaded ? '' : 'invisible'}`}
            />
        </div>
    );
}
