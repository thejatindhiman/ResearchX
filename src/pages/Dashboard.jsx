import React, { useState } from 'react';
import LandingPage from './LandingPage';
import DashboardPage from './DashboardPage';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
    const [showDashboard, setShowDashboard] = useState(false);

    const handleEnterDashboard = () => {
        setShowDashboard(true);
    };

    return (
        <div className="relative w-full min-h-screen">
            <AnimatePresence mode="wait">
                {!showDashboard ? (
                    <motion.div
                        key="landing"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="h-screen overflow-hidden"
                    >
                        <LandingPage onEnterDashboard={handleEnterDashboard} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="dashboard"
                        initial={{ y: '100%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1] // Custom easing for smooth slide
                        }}
                        className="min-h-screen w-full"
                    >
                        <DashboardPage />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
