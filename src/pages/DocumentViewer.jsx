import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Highlighter, MessageSquare, BookmarkPlus, ChevronRight, Download, Share2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const DocumentViewer = () => {
    const [selectedHighlight, setSelectedHighlight] = useState(null);

    const tableOfContents = [
        { id: 1, title: "Abstract", page: 1 },
        { id: 2, title: "1. Introduction", page: 2 },
        { id: 3, title: "2. Methodology", page: 5 },
        { id: 4, title: "3. Results", page: 12 },
        { id: 5, title: "4. Discussion", page: 18 },
        { id: 6, title: "5. Conclusion", page: 24 },
        { id: 7, title: "References", page: 26 },
    ];

    const annotations = [
        {
            id: 1,
            type: 'highlight',
            page: 2,
            text: "Quantum entanglement demonstrates non-local correlations...",
            color: 'yellow',
            note: "Key concept for understanding the paper's main argument"
        },
        {
            id: 2,
            type: 'comment',
            page: 5,
            text: "The experimental setup uses a novel cooling mechanism...",
            color: 'blue',
            note: "Compare this with the 2023 paper by Chen et al."
        },
        {
            id: 3,
            type: 'highlight',
            page: 12,
            text: "Results show 99.7% fidelity in entanglement preservation...",
            color: 'green',
            note: "Impressive! This exceeds previous benchmarks."
        },
    ];

    return (
        <div className="h-screen flex pt-16">
            {/* Left Sidebar - Table of Contents */}
            <div className="w-64 border-r border-white/5 bg-background-card/30 backdrop-blur-xl overflow-y-auto">
                <div className="p-6">
                    <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <FileText size={16} className="text-primary" />
                        Contents
                    </h2>
                    <nav className="space-y-1">
                        {tableOfContents.map((item) => (
                            <button
                                key={item.id}
                                className="w-full text-left px-3 py-2 rounded-lg text-sm text-text-secondary hover:text-white hover:bg-white/5 transition-all flex items-center justify-between group"
                            >
                                <span>{item.title}</span>
                                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                    p.{item.page}
                                </span>
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Main Document Area */}
            <div className="flex-1 flex flex-col">
                {/* Toolbar */}
                <div className="h-14 border-b border-white/5 bg-background-card/50 backdrop-blur-xl flex items-center justify-between px-6">
                    <div className="flex items-center gap-2">
                        <h1 className="text-sm font-semibold text-white">
                            Quantum Entanglement in Macroscopic Systems
                        </h1>
                        <span className="text-xs text-text-secondary">• Page 2 of 28</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button className="px-3 py-1.5 text-xs !bg-white/5 hover:!bg-white/10">
                            <Highlighter size={14} className="mr-1" />
                            Highlight
                        </Button>
                        <Button className="px-3 py-1.5 text-xs !bg-white/5 hover:!bg-white/10">
                            <MessageSquare size={14} className="mr-1" />
                            Comment
                        </Button>
                        <Button className="px-3 py-1.5 text-xs !bg-white/5 hover:!bg-white/10">
                            <BookmarkPlus size={14} />
                        </Button>
                        <div className="w-px h-6 bg-white/10 mx-2" />
                        <Button className="px-3 py-1.5 text-xs !bg-white/5 hover:!bg-white/10">
                            <Download size={14} />
                        </Button>
                        <Button className="px-3 py-1.5 text-xs !bg-white/5 hover:!bg-white/10">
                            <Share2 size={14} />
                        </Button>
                    </div>
                </div>

                {/* Document Preview */}
                <div className="flex-1 overflow-y-auto bg-gradient-to-b from-background-main to-background-card/20 p-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <Card className="p-12 bg-white/[0.02] min-h-[1000px]">
                            {/* Mocked Document Content */}
                            <div className="prose prose-invert max-w-none">
                                <h1 className="text-3xl font-bold text-white mb-6">
                                    1. Introduction
                                </h1>

                                <p className="text-gray-300 leading-relaxed mb-4">
                                    Quantum entanglement has long been considered one of the most fascinating and counterintuitive phenomena in quantum mechanics. First described by Einstein, Podolsky, and Rosen in their famous 1935 paper, entanglement demonstrates correlations between particles that appear to violate classical notions of locality.
                                </p>

                                <div className="bg-yellow-500/10 border-l-4 border-yellow-500/50 p-4 my-6 rounded-r">
                                    <p className="text-gray-200 leading-relaxed">
                                        <span className="bg-yellow-500/20 px-1">Quantum entanglement demonstrates non-local correlations</span> that have been experimentally verified countless times, yet the mechanism by which this occurs remains one of the deepest mysteries in physics.
                                    </p>
                                </div>

                                <p className="text-gray-300 leading-relaxed mb-4">
                                    While entanglement has been extensively studied in microscopic systems such as photons and electrons, extending these phenomena to macroscopic scales has proven extraordinarily challenging. Decoherence—the loss of quantum properties due to environmental interactions—typically destroys entanglement before it can be observed at larger scales.
                                </p>

                                <p className="text-gray-300 leading-relaxed mb-4">
                                    In this paper, we present a novel experimental approach that successfully maintains quantum entanglement in systems containing up to 10^12 atoms. Our method employs advanced cooling techniques combined with electromagnetic shielding to minimize decoherence effects.
                                </p>

                                <h2 className="text-2xl font-bold text-white mt-8 mb-4">
                                    1.1 Previous Work
                                </h2>

                                <p className="text-gray-300 leading-relaxed mb-4">
                                    Several research groups have attempted to scale quantum entanglement to macroscopic systems. Notable efforts include the work by Chen et al. (2023), who achieved entanglement in systems of 10^8 atoms, and the groundbreaking experiments by the Vienna group in 2021.
                                </p>

                                <div className="bg-blue-500/10 border-l-4 border-blue-500/50 p-4 my-6 rounded-r relative group cursor-pointer hover:bg-blue-500/15 transition-all">
                                    <p className="text-gray-200 leading-relaxed">
                                        <span className="bg-blue-500/20 px-1">The experimental setup uses a novel cooling mechanism</span> that reduces thermal noise by three orders of magnitude compared to conventional dilution refrigerators.
                                    </p>
                                    <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MessageSquare size={16} className="text-blue-400" />
                                    </div>
                                </div>

                                <p className="text-gray-300 leading-relaxed">
                                    However, these previous attempts were limited by the fundamental challenge of isolating large quantum systems from environmental perturbations. Our approach addresses this limitation through a combination of cryogenic isolation and active feedback control.
                                </p>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>

            {/* Right Sidebar - Annotations */}
            <div className="w-80 border-l border-white/5 bg-background-card/30 backdrop-blur-xl overflow-y-auto">
                <div className="p-6">
                    <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                        <Highlighter size={16} className="text-primary" />
                        Annotations ({annotations.length})
                    </h2>
                    <div className="space-y-4">
                        {annotations.map((annotation) => (
                            <motion.div
                                key={annotation.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: annotation.id * 0.1 }}
                            >
                                <Card className="p-4 cursor-pointer hover:bg-white/10 transition-all group">
                                    <div className="flex items-start gap-2 mb-2">
                                        <div className={`w-3 h-3 rounded-full mt-1 ${annotation.color === 'yellow' ? 'bg-yellow-500' :
                                                annotation.color === 'blue' ? 'bg-blue-500' :
                                                    'bg-green-500'
                                            }`} />
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs text-text-secondary">Page {annotation.page}</span>
                                                <ChevronRight size={14} className="text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                            <p className="text-xs text-gray-300 leading-relaxed mb-2">
                                                "{annotation.text}"
                                            </p>
                                            {annotation.note && (
                                                <p className="text-xs text-text-secondary italic">
                                                    {annotation.note}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DocumentViewer;
