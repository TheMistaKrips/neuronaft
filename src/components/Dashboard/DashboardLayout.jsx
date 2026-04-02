import React, { useState } from 'react';
import SidebarLeft from './SidebarLeft';
import SidebarRight from './SidebarRight';
import MainWorkspace from './MainWorkspace';
import './DashboardLayout.css';

const DashboardLayout = () => {
    const [activeTab, setActiveTab] = useState('Generate');

    return (
        <div className="dashboard-root">
            {/* Поиск вынесен вверх, чтобы не мешать 4:3 контейнеру */}
            <div className="top-search-area">
                <div className="search-pill">
                    <input type="text" placeholder="Enter your request" />
                    <button className="search-btn">Search <span className="h-badge">H</span></button>
                </div>
            </div>

            <div className="dashboard-inner-container">
                <SidebarLeft activeTab={activeTab} setActiveTab={setActiveTab} />

                <div className="workspace-center-43">
                    <MainWorkspace activeTab={activeTab} />
                </div>

                <SidebarRight />
            </div>
        </div>
    );
};

export default DashboardLayout;