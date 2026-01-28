import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function ThemeToggle() {
    const { isDark, toggleTheme } = useTheme();

    return (
        <motion.button
            onClick={toggleTheme}
            className="relative w-14 h-7 rounded-full bg-titian-mist dark:bg-titian-charcoal/50 flex items-center p-1 transition-colors"
            whileTap={{ scale: 0.95 }}
        >
            {/* Toggle Ball */}
            <motion.div
                layout
                className={`w-5 h-5 rounded-full bg-titian-charcoal dark:bg-titian-sand flex items-center justify-center shadow-md ${
                    isDark ? 'ml-auto' : 'ml-0'
                }`}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
                {isDark ? (
                    <Moon className="w-3 h-3 text-titian-charcoal" />
                ) : (
                    <Sun className="w-3 h-3 text-titian-sand" />
                )}
            </motion.div>
        </motion.button>
    );
}
