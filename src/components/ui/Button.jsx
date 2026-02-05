import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const Button = ({ children, className, variant = 'primary', ...props }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "relative rounded-full font-semibold transition-all duration-300 overflow-hidden",
                "bg-gradient-to-r from-purple-600 to-pink-500",
                "px-6 py-2",
                "text-white",
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
