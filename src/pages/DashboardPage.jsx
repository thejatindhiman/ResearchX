import React from 'react';
import DashboardContainer from '../components/layout/DashboardContainer';
import Sidebar from '../components/layout/Sidebar';
import ResearchTable from '../features/dashboard/ResearchTable';
import ActivityFeed from '../features/dashboard/ActivityFeed';

const DashboardPage = () => {
    return (
        <div className="pt-24 pb-20 px-4 md:px-6">
            <div className="w-full relative z-10">
                {/* Background Glow behind dashboard */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-purple-600/20 blur-[120px] rounded-full -z-10 pointer-events-none" />

                <DashboardContainer>
                    {/* Column 1: Sidebar */}
                    <Sidebar className="hidden md:flex" />

                    {/* Column 2: Main List */}
                    <ResearchTable className="min-w-0" />

                    {/* Column 3: Activity Feed */}
                    <ActivityFeed className="hidden lg:flex" />
                </DashboardContainer>
            </div>

            {/* Footer / Bottom spacing */}
            <div className="h-20" />
        </div>
    );
};

export default DashboardPage;
