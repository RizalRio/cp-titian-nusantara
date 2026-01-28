import { useState, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);

    // Use motion values for smoother performance
    const cursorX = useMotionValue(0);
    const cursorY = useMotionValue(0);

    // Spring animation for outer ring (follows slower)
    const springConfig = { damping: 25, stiffness: 200 };
    const ringX = useSpring(cursorX, springConfig);
    const ringY = useSpring(cursorY, springConfig);

    // Check if desktop
    useEffect(() => {
        const checkDesktop = () => {
            setIsDesktop(window.innerWidth >= 1024);
        };
        
        checkDesktop();
        window.addEventListener('resize', checkDesktop);
        return () => window.removeEventListener('resize', checkDesktop);
    }, []);

    // Mouse move handler
    const handleMouseMove = useCallback((e) => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
        setIsVisible(true);
    }, [cursorX, cursorY]);

    // Handle hover on interactive elements
    const handleElementHover = useCallback((e) => {
        const target = e.target;
        if (target.matches('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')) {
            setIsHovering(true);
        }
    }, []);

    const handleElementLeave = useCallback((e) => {
        const target = e.target;
        if (target.matches('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')) {
            setIsHovering(false);
        }
    }, []);

    useEffect(() => {
        if (!isDesktop) return;

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', () => setIsVisible(false));
        document.addEventListener('mouseenter', () => setIsVisible(true));
        
        // Use event delegation for hover
        document.addEventListener('mouseover', handleElementHover);
        document.addEventListener('mouseout', handleElementLeave);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleElementHover);
            document.removeEventListener('mouseout', handleElementLeave);
        };
    }, [isDesktop, handleMouseMove, handleElementHover, handleElementLeave]);

    // Don't render on mobile/tablet
    if (!isDesktop) {
        return null;
    }

    return (
        <>
            {/* Main cursor dot - follows exactly */}
            <motion.div
                className="fixed top-0 left-0 w-4 h-4 bg-titian-terracotta rounded-full pointer-events-none z-[9999]"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    scale: isHovering ? 0.5 : 1,
                    opacity: isVisible ? 1 : 0,
                }}
                transition={{
                    scale: { type: "spring", stiffness: 300, damping: 20 },
                    opacity: { duration: 0.2 }
                }}
            />
            
            {/* Outer ring - follows with delay */}
            <motion.div
                className="fixed top-0 left-0 w-10 h-10 border-2 border-titian-terracotta/40 rounded-full pointer-events-none z-[9998]"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    scale: isHovering ? 1.8 : 1,
                    opacity: isVisible ? 1 : 0,
                    borderColor: isHovering ? 'rgba(192, 127, 94, 0.8)' : 'rgba(192, 127, 94, 0.4)',
                }}
                transition={{
                    scale: { type: "spring", stiffness: 200, damping: 20 },
                    opacity: { duration: 0.2 },
                    borderColor: { duration: 0.2 }
                }}
            />
        </>
    );
}
