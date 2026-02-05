import React from 'react';
import { cn } from '../../lib/utils';

const Card = ({ children, className, ...props }) => {
    return (
        <div
            className={cn(
                "bg-[#0f0c29]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-glow transition-all duration-300 hover:bg-[#0f0c29]/80",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
