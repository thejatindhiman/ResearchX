import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { StickyNote, Plus, Search, Tag, Calendar, Edit, Trash2, Star } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const NotesPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTag, setSelectedTag] = useState('all');

    const notes = [
        {
            id: 1,
            title: "Key Insights from Quantum Paper",
            content: "Non-locality is preserved at macroscopic scales under specific thermal conditions. This is a breakthrough finding that challenges...",
            tags: ["Physics", "Quantum"],
            date: "2024-10-24",
            starred: true,
            color: "purple"
        },
        {
            id: 2,
            title: "Legal Precedent Analysis",
            content: "The 2023 ruling establishes a new framework for AI liability. Key points include: 1) Developer responsibility, 2) User accountability...",
            tags: ["Law", "AI Ethics"],
            date: "2024-10-22",
            starred: false,
            color: "blue"
        },
        {
            id: 3,
            title: "Literature Review Summary",
            content: "Reviewed 15 papers on neural radiance fields. Common themes: real-time rendering, view synthesis, 3D reconstruction...",
            tags: ["Computer Vision", "3D"],
            date: "2024-10-20",
            starred: true,
            color: "green"
        },
        {
            id: 4,
            title: "Research Methodology Notes",
            content: "Experimental design considerations: sample size calculation, control variables, statistical power analysis...",
            tags: ["Methodology"],
            date: "2024-10-18",
            starred: false,
            color: "orange"
        },
        {
            id: 5,
            title: "Meeting Notes - Lab Discussion",
            content: "Discussed next steps for the entanglement experiment. Action items: calibrate sensors, order new cooling system...",
            tags: ["Lab", "Action Items"],
            date: "2024-10-15",
            starred: false,
            color: "pink"
        },
        {
            id: 6,
            title: "Citation Format Reference",
            content: "APA 7th edition guidelines for research papers. Remember: Author, Year, Title, Journal, Volume, Pages...",
            tags: ["Reference", "Writing"],
            date: "2024-10-10",
            starred: true,
            color: "cyan"
        },
    ];

    const allTags = ["all", ...new Set(notes.flatMap(note => note.tags))];

    const filteredNotes = notes.filter(note => {
        const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.content.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTag = selectedTag === 'all' || note.tags.includes(selectedTag);
        return matchesSearch && matchesTag;
    });

    const colorMap = {
        purple: 'from-purple-500/20 to-purple-600/10 border-purple-500/20',
        blue: 'from-blue-500/20 to-blue-600/10 border-blue-500/20',
        green: 'from-green-500/20 to-green-600/10 border-green-500/20',
        orange: 'from-orange-500/20 to-orange-600/10 border-orange-500/20',
        pink: 'from-pink-500/20 to-pink-600/10 border-pink-500/20',
        cyan: 'from-cyan-500/20 to-cyan-600/10 border-cyan-500/20',
    };

    return (
        <div className="min-h-screen pt-16">
            {/* Header */}
            <div className="border-b border-white/5 bg-background-card/50 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                                <StickyNote className="text-primary" size={32} />
                                Knowledge Base
                            </h1>
                            <p className="text-sm text-text-secondary mt-2">
                                {filteredNotes.length} notes • Organize your research insights
                            </p>
                        </div>
                        <Button className="px-6">
                            <Plus size={18} className="mr-2" />
                            New Note
                        </Button>
                    </div>

                    {/* Search and Filters */}
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                            <Input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search notes..."
                                className="pl-12"
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {allTags.map((tag) => (
                                <button
                                    key={tag}
                                    onClick={() => setSelectedTag(tag)}
                                    className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${selectedTag === tag
                                            ? 'bg-primary text-white shadow-glow-sm'
                                            : 'bg-white/5 text-text-secondary hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {tag === 'all' ? 'All Notes' : tag}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Notes Grid */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNotes.map((note, idx) => (
                        <motion.div
                            key={note.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Card className={`p-6 h-full flex flex-col bg-gradient-to-br ${colorMap[note.color]} hover:scale-[1.02] transition-all cursor-pointer group relative overflow-hidden`}>
                                {/* Starred Badge */}
                                {note.starred && (
                                    <div className="absolute top-4 right-4">
                                        <Star size={16} className="text-yellow-400 fill-yellow-400" />
                                    </div>
                                )}

                                {/* Title */}
                                <h3 className="text-lg font-semibold text-white mb-3 pr-6">
                                    {note.title}
                                </h3>

                                {/* Content Preview */}
                                <p className="text-sm text-gray-300 leading-relaxed mb-4 flex-1 line-clamp-4">
                                    {note.content}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {note.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-2 py-1 rounded text-[10px] font-medium bg-white/10 text-gray-200 border border-white/10"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                    <div className="flex items-center gap-2 text-xs text-text-secondary">
                                        <Calendar size={12} />
                                        {new Date(note.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                                            <Edit size={14} className="text-text-secondary hover:text-white" />
                                        </button>
                                        <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                                            <Trash2 size={14} className="text-text-secondary hover:text-red-400" />
                                        </button>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredNotes.length === 0 && (
                    <div className="text-center py-20">
                        <StickyNote size={64} className="text-text-secondary mx-auto mb-4 opacity-50" />
                        <h3 className="text-xl font-semibold text-white mb-2">No notes found</h3>
                        <p className="text-text-secondary mb-6">
                            {searchQuery ? 'Try a different search term' : 'Create your first note to get started'}
                        </p>
                        <Button className="px-6">
                            <Plus size={18} className="mr-2" />
                            Create Note
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotesPage;
