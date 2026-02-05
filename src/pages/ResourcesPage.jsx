import React from 'react';
import { motion } from 'framer-motion';

const ResourcesPage = () => {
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
                        Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Resources</span>
                    </h1>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                        Everything you need to master ResearchX and elevate your research workflow.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {[
                        {
                            category: "Documentation",
                            items: ["Getting Started Guide", "API Reference", "Best Practices", "FAQs"]
                        },
                        {
                            category: "Tutorials",
                            items: ["Video Walkthroughs", "Step-by-Step Guides", "Use Case Examples", "Webinar Recordings"]
                        },
                        {
                            category: "Community",
                            items: ["Discussion Forum", "User Stories", "Feature Requests", "Bug Reports"]
                        },
                        {
                            category: "Support",
                            items: ["Help Center", "Contact Support", "Live Chat", "Email Support"]
                        }
                    ].map((resource, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all"
                        >
                            <h3 className="text-2xl font-semibold text-white mb-4">{resource.category}</h3>
                            <ul className="space-y-2">
                                {resource.items.map((item, i) => (
                                    <li key={i} className="text-text-secondary flex items-center gap-2">
                                        <span className="text-purple-400">→</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ResourcesPage;
