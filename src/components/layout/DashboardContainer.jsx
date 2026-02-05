import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const DashboardContainer = ({ children, className }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className={cn(
                "relative w-full max-w-[1400px] h-[85vh] mx-auto",
                "bg-[#0f0c29]/90 backdrop-blur-2xl rounded-3xl",
                "border border-white/10 shadow-glow-lg",
                "flex overflow-hidden",
                className
            )}
        >
            {/* Smooth ambient glow from above - no harsh line */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[120%] h-64 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/30 via-purple-500/10 to-transparent blur-[100px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-pink-500/20 via-pink-500/5 to-transparent blur-[120px]" />
            </div>

            {/* Soft top inner glow - spreads downward smoothly */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

            {/* Side glows for depth */}
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-purple-500/10 to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-pink-500/10 to-transparent pointer-events-none" />

            {children}
        </motion.div>
    );
};

export default DashboardContainer;
