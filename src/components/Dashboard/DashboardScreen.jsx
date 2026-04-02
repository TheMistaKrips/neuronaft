import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SidebarLeft from './SidebarLeft';
import SidebarRight from './SidebarRight';
import MainWorkspace from './MainWorkspace';
import graphImg from '../../assets/graph.png'; // Убедись, что путь верный

const DashboardScreen = () => {
    const [activeTab, setActiveTab] = useState('Generate');
    const [searchQuery, setSearchQuery] = useState('');

    const styles = {
        root: {
            width: '100vw',
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: "'Inter', sans-serif",
            color: '#fff',
            padding: '20px',
            position: 'relative',
            overflow: 'hidden',
        },
        graphTopRight: {
            position: 'absolute',
            top: '-2%',
            right: '-2%',
            width: '250px',
            opacity: 0.4,
            pointerEvents: 'none',
            zIndex: 0,
        },
        graphBottomLeft: {
            position: 'absolute',
            bottom: '-2%',
            left: '-2%',
            width: '250px',
            opacity: 0.4,
            pointerEvents: 'none',
            zIndex: 0,
            transform: 'scaleX(-1) scaleY(-1)',
        },
        appShell: {
            width: '100%',
            maxWidth: '1500px',
            height: '92vh',
            // Красивый градиентный фон всего контейнера
            background: 'linear-gradient(180deg, #1a1a2e 0%, #11111a 100%)',
            borderRadius: '40px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.8), inset 0 0 20px rgba(168, 85, 247, 0.05)',
            display: 'flex',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 1, // Поверх графов
        },
        centerColumn: {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0,
            padding: '30px 0',
        },
        topNav: {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            marginBottom: '30px',
            padding: '0 40px', // Выравнивание с MainWorkspace
        },
        searchContainer: {
            display: 'flex',
            alignItems: 'center',
            background: '#181824',
            borderRadius: '100px',
            padding: '4px 6px 4px 20px',
            width: '100%', // Поиск на всю ширину
            border: '1px solid rgba(255,255,255,0.05)',
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.2)',
        },
        searchInput: {
            background: 'transparent',
            border: 'none',
            color: '#fff',
            flex: 1,
            outline: 'none',
            fontSize: '14px',
        },
        searchButton: {
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            border: 'none',
            padding: '8px 24px',
            borderRadius: '100px',
            color: '#fff',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
        },
        hBadge: {
            background: 'rgba(0, 0, 0, 0.3)',
            width: '20px',
            height: '20px',
            fontSize: '11px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#a0ff7b',
        }
    };

    return (
        <motion.div style={styles.root} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
            {/* Задние графы */}
            <img src={graphImg} style={styles.graphTopRight} alt="" />
            <img src={graphImg} style={styles.graphBottomLeft} alt="" />

            <div style={styles.appShell}>
                {/* Левый статичный сайдбар */}
                <SidebarLeft activeTab={activeTab} setActiveTab={setActiveTab} />

                {/* Центральная адаптивная зона */}
                <div style={styles.centerColumn}>
                    <div style={styles.topNav}>
                        <div style={styles.searchContainer}>
                            <input
                                type="text"
                                placeholder="Enter your request"
                                style={styles.searchInput}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={styles.searchButton}>
                                <span>Search</span>
                                <div style={styles.hBadge}>H</div>
                            </motion.button>
                        </div>
                    </div>

                    <MainWorkspace />
                </div>

                {/* Правый статичный сайдбар */}
                <SidebarRight />
            </div>
        </motion.div>
    );
};

export default DashboardScreen;