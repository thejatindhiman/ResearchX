import React from 'react';
import { cn } from '../../lib/utils';
import { Sparkles, MessageSquare, Clock } from 'lucide-react';

const ActivityFeed = ({ className }) => {
    return (
        <div className={cn("w-80 h-full border-l border-white/5 bg-[#0a0818]/50 flex flex-col", className)}>
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
                <h3 className="font-semibold text-white">AI Insights</h3>
                <div className="flex bg-white/5 rounded-lg p-0.5">
                    <button className="px-2 py-1 text-[10px] rounded bg-white/10 text-white shadow-sm">All</button>
                    <button className="px-2 py-1 text-[10px] rounded text-text-secondary hover:text-white">Mentions</button>
                </div>
            </div>

            {/* Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">

                {/* Item 1 */}
                <div className="group">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                            <Sparkles size={12} className="text-white" />
                        </div>
                        <span className="text-xs font-bold text-white">Summarizer Bot</span>
                        <span className="text-[10px] text-text-secondary ml-auto">10m ago</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-xl rounded-tl-none p-3 hover:bg-white/10 transition-colors cursor-pointer">
                        <p className="text-xs text-gray-300 leading-relaxed">
                            I've analyzed <span className="text-primary-accent">Quantum Entanglement</span>. Key insight: Non-locality is preserved even at macroscopic scales under specific thermal conditions.
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/20">Summary</span>
                        </div>
                    </div>
                </div>

                {/* Item 2 */}
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs text-white">
                            SJ
                        </div>
                        <span className="text-xs font-bold text-gray-200">Dr. Sarah Jenkins</span>
                        <span className="text-[10px] text-text-secondary ml-auto">1h ago</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-xl rounded-tl-none p-3 hover:bg-white/10 transition-colors">
                        <p className="text-xs text-gray-300">
                            Check text on Page 4. The formula for entropy seems to have a typo relative to the 2023 paper.
                        </p>
                        <div className="mt-2 flex items-center gap-2 text-text-secondary hover:text-white cursor-pointer transition-colors">
                            <MessageSquare size={12} />
                            <span className="text-[10px]">Reply</span>
                        </div>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="group">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                            <Clock size={12} className="text-blue-400" />
                        </div>
                        <span className="text-xs font-bold text-gray-200">System</span>
                        <span className="text-[10px] text-text-secondary ml-auto">2h ago</span>
                    </div>
                    <div className="text-xs text-text-secondary pl-8">
                        Analysis of <span className="text-white">Neural Radiance Fields</span> completed.
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ActivityFeed;
