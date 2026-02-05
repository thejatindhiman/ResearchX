import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const PricingPage = () => {
    const plans = [
        {
            name: "Free",
            price: "₹0",
            period: "forever",
            features: [
                "5 research papers per month",
                "Basic AI analysis",
                "1 GB storage",
                "Community support"
            ]
        },
        {
            name: "Pro",
            price: "₹2,499",
            period: "per month",
            features: [
                "Unlimited research papers",
                "Advanced AI analysis",
                "50 GB storage",
                "Priority support",
                "Collaboration tools",
                "Export to all formats"
            ],
            popular: true
        },
        {
            name: "Enterprise",
            price: "Custom",
            period: "contact us",
            features: [
                "Everything in Pro",
                "Unlimited storage",
                "Dedicated support",
                "Custom integrations",
                "Team management",
                "SLA guarantee"
            ]
        }
    ];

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
                        Simple <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Pricing</span>
                    </h1>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                        Choose the perfect plan for your research needs. Upgrade or downgrade anytime.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`glass rounded-2xl p-8 border transition-all relative ${plan.popular
                                ? 'border-purple-500/60 shadow-lg shadow-purple-500/20'
                                : 'border-purple-500/20 hover:border-purple-500/40'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                <span className="text-text-secondary ml-2">/ {plan.period}</span>
                            </div>

                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="text-text-secondary flex items-start gap-2">
                                        <span className="text-purple-400 mt-1">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button className="w-full">
                                {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PricingPage;
