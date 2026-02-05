import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Library, MessageSquare, FileText, StickyNote, Settings as SettingsIcon } from 'lucide-react';
import Card from '../ui/Card';

const Sidebar = ({ className }) => {
    const location = useLocation();

    const menuItems = [
        { icon: Library, label: "Library", path: "/", active: location.pathname === "/" },
        { icon: MessageSquare, label: "Chat", path: "/chat", active: location.pathname === "/chat" },
        { icon: FileText, label: "Documents", path: "/documents", active: location.pathname === "/documents" },
        { icon: StickyNote, label: "Notes", path: "/notes", active: location.pathname === "/notes" },
        { icon: SettingsIcon, label: "Settings", path: "/settings", active: location.pathname === "/settings" },
    ];

    return (
        <aside className={cn("w-64 h-full flex flex-col p-6 border-r border-white/5", className)}>
            {/* Logo Area */}
            <div className="flex items-center gap-3 mb-10">
                <span className="text-lg font-bold text-white tracking-wide">ResearchX</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 flex flex-col gap-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.label}
                        to={item.path}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-medium",
                            item.active
                                ? "bg-primary/20 text-white shadow-[0_0_20px_-5px_rgba(124,58,237,0.4)] border border-primary/20"
                                : "text-text-secondary hover:text-white hover:bg-white/5"
                        )}
                    >
                        <item.icon size={18} />
                        {item.label}
                    </Link>
                ))}
            </nav>

            {/* Progress Widget */}
            <Card className="mt-auto bg-gradient-to-br from-purple-900/40 to-transparent border-white/5 p-4 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 blur-2xl -mr-10 -mt-10 rounded-full" />

                <div className="relative z-10">
                    <div className="text-xs text-text-secondary mb-1">Weekly Goal</div>
                    <div className="text-2xl font-bold text-white mb-2">30%</div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-[30%] bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                    </div>
                    <div className="mt-3 text-[10px] text-purple-200 flex items-center gap-1">
                        <span>🚀</span> 2 papers read
                    </div>
                </div>
            </Card>
        </aside>
    );
};

export default Sidebar;
