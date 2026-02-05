import React from 'react';
import { motion } from 'framer-motion';

const FeaturesPage = () => {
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
                        Powerful <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Features</span>
                    </h1>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                        Discover the cutting-edge capabilities that make ResearchX the ultimate research companion.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { title: "AI-Powered Analysis", description: "Leverage advanced AI to extract insights from research papers automatically." },
                        { title: "Smart Citations", description: "Automatically generate and manage citations in multiple formats." },
                        { title: "Collaborative Workspace", description: "Work together with your team in real-time on research projects." },
                        { title: "Knowledge Graph", description: "Visualize connections between research topics and papers." },
                        { title: "Literature Review", description: "Streamline your literature review process with intelligent recommendations." },
                        { title: "Export & Integration", description: "Export your work and integrate with popular research tools." }
                    ].map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all"
                        >
                            <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                            <p className="text-text-secondary">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturesPage;
