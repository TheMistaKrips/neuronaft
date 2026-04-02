import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Zap, Image as ImageIcon, Folder, Sparkles } from 'lucide-react';
import neuroLogo from '../../assets/neuro_logo.png';
import leftBg from '../../assets/LeftSidebar.png';

const menu = [
    { id: 'Neural nets', icon: <Bot size={18} /> },
    { id: 'Generate', icon: <Zap size={18} /> },
    { id: 'Images', icon: <ImageIcon size={18} /> },
    { id: 'Projects', icon: <Folder size={18} /> },
    { id: 'Promty', icon: <Sparkles size={18} /> },
];

const SidebarLeft = ({ activeTab, setActiveTab }) => {
    const [hovered, setHovered] = useState(null);

    const styles = {
        container: {
            position: 'relative',
            width: '280px',
            flexShrink: 0,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
        },
        bgImage: {
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'fill',
            zIndex: 0,
            pointerEvents: 'none',
        },
        content: {
            position: 'relative',
            padding: '40px 20px 40px 30px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1,
        },
        logoSection: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '40px',
        },
        navBrand: {
            fontWeight: 700,
            fontSize: '18px',
            letterSpacing: '1px',
            background: 'linear-gradient(90deg, #5B8DEF, #C772DD)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
        },
        headerLabel: {
            color: '#fff',
            fontWeight: 600,
            fontSize: '14px',
            marginBottom: '4px',
        },
        subLabel: {
            color: '#5b5c7e',
            fontSize: '12px',
            marginBottom: '30px',
        },
        navRow: (isActive, isHovered) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '8px 12px',
            cursor: 'pointer',
            color: isActive ? '#fff' : isHovered ? '#d1d1e0' : '#5b5c7e',
            background: isActive ? 'linear-gradient(90deg, rgba(168, 85, 247, 0.15) 0%, transparent 100%)' : 'transparent',
            borderRadius: '16px',
            transition: 'all 0.3s ease',
            marginBottom: '8px',
        }),
        iconBox: (isActive) => ({
            width: '42px',
            height: '42px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '12px',
            background: isActive ? 'linear-gradient(135deg, #e879f9, #a855f7)' : 'rgba(255, 255, 255, 0.03)',
            boxShadow: isActive ? '0 0 20px rgba(168, 85, 247, 0.5)' : 'none',
            color: isActive ? '#11111a' : '#5b5c7e',
        }),
        navText: (isActive) => ({
            fontSize: '15px',
            fontWeight: isActive ? 600 : 500,
        })
    };

    return (
        <div style={styles.container}>
            <img src={leftBg} style={styles.bgImage} alt="" />
            <div style={styles.content}>
                <div style={styles.logoSection}>
                    <img src={neuroLogo} alt="Logo" style={{ width: '32px', height: '32px' }} />
                    <span style={styles.navBrand}>NEURONAFT</span>
                </div>

                <div style={styles.headerLabel}>Neurospace</div>
                <div style={styles.subLabel}>Select the features<br />you need</div>

                <nav style={{ display: 'flex', flexDirection: 'column' }}>
                    {menu.map(item => {
                        const isActive = activeTab === item.id;
                        const isHovered = hovered === item.id;
                        return (
                            <motion.div
                                key={item.id}
                                style={styles.navRow(isActive, isHovered)}
                                onClick={() => setActiveTab(item.id)}
                                onMouseEnter={() => setHovered(item.id)}
                                onMouseLeave={() => setHovered(null)}
                                whileTap={{ scale: 0.97 }}
                            >
                                <div style={styles.iconBox(isActive)}>
                                    {item.icon}
                                </div>
                                <span style={styles.navText(isActive)}>{item.id}</span>
                            </motion.div>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
};

export default SidebarLeft;