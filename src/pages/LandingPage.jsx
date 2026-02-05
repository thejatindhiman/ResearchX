import React from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import DashboardContainer from '../components/layout/DashboardContainer';
import Sidebar from '../components/layout/Sidebar';
import ResearchTable from '../features/dashboard/ResearchTable';
import ActivityFeed from '../features/dashboard/ActivityFeed';
import { motion } from 'framer-motion';

const LandingPage = ({ onEnterDashboard }) => {
    const navigate = useNavigate();

    const handleEnterDashboard = () => {
        navigate('/dashboard');
    };

    return (
        <div className="h-screen w-screen overflow-hidden flex flex-col items-center justify-center md:justify-start px-3 md:px-4 md:pt-20">
            {/* Intro - Centered on mobile, top-aligned on desktop */}
            <div className="text-center max-w-3xl mx-auto space-y-2 md:space-y-2 mb-16 md:mb-16 relative z-50">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Badge>✨ The Future of Research with AI</Badge>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight px-2"
                >
                    Smart Research. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 animate-gradient-x">
                        Smarter Growth.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-xs sm:text-sm md:text-base text-text-secondary max-w-2xl mx-auto px-2"
                >
                    ResearchX is an AI-driven tool built to streamline literature reviews, drive academic insight, and scale knowledge effortlessly.
                </motion.p>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="pt-4 md:pt-3 pointer-events-auto"
                >
                    <Button
                        onClick={handleEnterDashboard}
                        className="text-xs sm:text-sm md:text-base px-5 sm:px-6 md:px-8 py-1.5 sm:py-2 cursor-pointer"
                    >
                        Enter Dashboard →
                    </Button>
                </motion.div>
            </div>

            {/* Dashboard Preview - Hidden on mobile, visible on desktop */}
            <div className="hidden md:flex w-full flex-1 relative z-10 pointer-events-none items-start justify-center overflow-hidden pb-4 max-h-[60vh]">
                {/* Background Glow behind dashboard */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-purple-600/20 blur-[120px] rounded-full -z-10 pointer-events-none" />

                <div className="min-w-[1024px] max-w-7xl mx-auto scale-75 lg:scale-90 origin-top mt-4">
                    <DashboardContainer>
                        {/* Column 1: Sidebar - Always visible for preview */}
                        <Sidebar className="flex" />

                        {/* Column 2: Main List */}
                        <ResearchTable className="min-w-0" />

                        {/* Column 3: Activity Feed - Always visible for preview */}
                        <ActivityFeed className="flex" />
                    </DashboardContainer>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
