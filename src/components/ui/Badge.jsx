import React from 'react';
import { cn } from '../../lib/utils';

const Badge = ({ children, className }) => {
    return (
        <div className={cn(
            "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide",
            "bg-white/5 border border-white/10 backdrop-blur-md text-purple-200 shadow-[0_0_15px_-5px_rgba(124,58,237,0.3)]",
            className
        )}>
            {children}
        </div>
    );
};

export default Badge;
