import React from 'react';
import { cn } from '../../lib/utils';
import TableRow from '../../components/ui/TableRow';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Settings, Download, MoreHorizontal, FileText, CheckSquare, Square } from 'lucide-react';

const ResearchTable = ({ className }) => {
    const papers = [
        {
            id: 1,
            title: "Quantum Entanglement in Macroscopic Systems",
            tags: [
                { label: "PDF", color: "bg-red-500/20 text-red-200 border-red-500/20" },
                { label: "Physics", color: "bg-blue-500/20 text-blue-200 border-blue-500/20" },
                { label: "Q1 Journal", color: "bg-purple-500/20 text-purple-200 border-purple-500/20" }
            ],
            status: "Analyzed",
            date: "Oct 24, 2024"
        },
        {
            id: 2,
            title: "Generative AI for Legal Discovery Automation",
            tags: [
                { label: "Web", color: "bg-emerald-500/20 text-emerald-200 border-emerald-500/20" },
                { label: "Law", color: "bg-blue-500/20 text-blue-200 border-blue-500/20" },
            ],
            status: "Pending",
            date: "Oct 22, 2024"
        },
        {
            id: 3,
            title: "Neural Radiance Fields: A Comprehensive Review",
            tags: [
                { label: "PDF", color: "bg-red-500/20 text-red-200 border-red-500/20" },
                { label: "CV", color: "bg-orange-500/20 text-orange-200 border-orange-500/20" },
            ],
            status: "Draft",
            date: "Oct 20, 2024"
        }
    ];

    return (
        <div className={cn("flex-1 flex flex-col bg-transparent", className)}>
            {/* Header */}
            <div className="h-16 border-b border-white/5 flex items-center justify-between px-6">
                <h2 className="text-lg font-semibold text-white">Research Papers</h2>
                <div className="flex items-center gap-2">
                    <Button className="px-3 py-1 text-xs border border-white/10 !bg-white/5 hover:!bg-white/10">
                        Import
                    </Button>
                    <button className="p-2 text-text-secondary hover:text-white transition-colors">
                        <Settings size={18} />
                    </button>
                </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 px-6 py-3 border-b border-white/5 text-xs text-text-secondary uppercase tracking-wider font-medium">
                <div className="w-5"></div>
                <div>Title</div>
                <div className="hidden lg:block">Status</div>
                <div>Actions</div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
                {papers.map((paper) => (
                    <TableRow key={paper.id} className="grid-cols-[auto_1fr_auto_auto] gap-4 px-6 py-4">
                        <div className="text-text-secondary hover:text-white cursor-pointer">
                            <Square size={18} />
                        </div>

                        <div>
                            <div className="text-sm font-medium text-white mb-2 flex items-center gap-2">
                                <FileText size={16} className="text-primary" />
                                {paper.title}
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {paper.tags.map((tag, i) => (
                                    <span key={i} className={cn("px-2 py-0.5 rounded text-[10px] font-medium border", tag.color)}>
                                        {tag.label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="hidden lg:flex items-center">
                            <span className={cn(
                                "text-xs px-2 py-1 rounded-full border",
                                paper.status === "Analyzed" ? "border-green-500/20 text-green-300 bg-green-500/10" :
                                    paper.status === "Pending" ? "border-yellow-500/20 text-yellow-300 bg-yellow-500/10" :
                                        "border-gray-500/20 text-gray-400 bg-gray-500/10"
                            )}>
                                {paper.status}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 text-text-secondary">
                            <button className="hover:text-white transition-colors"><Download size={16} /></button>
                            <button className="hover:text-white transition-colors"><MoreHorizontal size={16} /></button>
                        </div>
                    </TableRow>
                ))}
            </div>
        </div>
    );
};

export default ResearchTable;
