import React from 'react';
import { motion } from 'framer-motion';

const SolutionsPage = () => {
    return (
        <div className="pt-32 pb-20 px-4 md:px-6 min-h-screen">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        Tailored <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Solutions</span>
                    </h1>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                        ResearchX adapts to your unique research needs across various domains and industries.
                    </p>
                </motion.div>

                <div className="space-y-8">
                    {[
                        { title: "Academic Research", description: "Perfect for universities, PhD students, and academic institutions conducting literature reviews and meta-analyses." },
                        { title: "Corporate R&D", description: "Accelerate innovation with comprehensive market research and competitive analysis tools." },
                        { title: "Medical & Healthcare", description: "Stay updated with the latest medical research and clinical trial data for evidence-based practice." },
                        { title: "Legal Research", description: "Efficiently navigate case law, statutes, and legal precedents with AI-powered search." }
                    ].map((solution, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all"
                        >
                            <h3 className="text-2xl font-semibold text-white mb-3">{solution.title}</h3>
                            <p className="text-text-secondary text-lg">{solution.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SolutionsPage;
