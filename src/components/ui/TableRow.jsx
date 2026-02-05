import React from 'react';
import { cn } from '../../lib/utils';

const TableRow = ({ children, className, ...props }) => {
    return (
        <div
            className={cn(
                "grid items-center p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group last:border-0",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default TableRow;
