import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Globe, Star, Clock, Maximize, Target, X } from 'lucide-react';
import rightBg from '../../assets/RightSidebar.png';

const rightMenu = [
    { id: 'Profile', icon: <User size={18} /> },
    { id: 'Community', icon: <Globe size={18} /> },
    { id: 'Favorites', icon: <Star size={18} /> },
    { id: 'History', icon: <Clock size={18} /> },
    { id: 'My projects', icon: <Maximize size={18} /> },
];

const SidebarRight = () => {
    const [hovered, setHovered] = useState(null);
    const [activeTab, setActiveTab] = useState('Profile');
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleAvatarClick = (e) => {
        e.stopPropagation();
        setIsProfileOpen(true);
    };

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
            padding: '40px 30px 40px 20px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            zIndex: 1,
        },
        topPill: {
            // Эффект затухающего свечения имени
            background: 'linear-gradient(270deg, rgba(99, 102, 241, 0.7) 0%, rgba(168, 85, 247, 0.3) 40%, transparent 100%)',
            padding: '12px 24px',
            borderRadius: '100px',
            fontSize: '15px',
            fontWeight: 600,
            color: '#fff',
            marginBottom: '40px',
            boxShadow: 'inset -5px 0 15px rgba(99, 102, 241, 0.4)',
        },
        headerLabel: {
            color: '#fff',
            fontWeight: 600,
            fontSize: '14px',
            marginBottom: '4px',
            textAlign: 'right',
        },
        subLabel: {
            color: '#5b5c7e',
            fontSize: '12px',
            marginBottom: '30px',
            textAlign: 'right',
        },
        navRow: (isActive, isHovered) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '16px',
            padding: '8px 12px',
            cursor: 'pointer',
            color: isActive ? '#fff' : isHovered ? '#d1d1e0' : '#5b5c7e',
            background: isActive ? 'linear-gradient(270deg, rgba(168, 85, 247, 0.15) 0%, transparent 100%)' : 'transparent',
            borderRadius: '16px',
            transition: 'all 0.3s ease',
            marginBottom: '12px',
            width: '100%',
        }),
        iconBox: (isActive, isProfile) => ({
            width: '42px',
            height: '42px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: isProfile ? '50%' : '12px',
            background: isActive ? 'linear-gradient(135deg, #e879f9, #a855f7)' : 'rgba(255, 255, 255, 0.03)',
            boxShadow: isActive ? '0 0 20px rgba(168, 85, 247, 0.5)' : 'none',
            color: isActive ? '#11111a' : '#5b5c7e',
            border: isActive ? 'none' : '1px solid rgba(255, 255, 255, 0.05)',
        }),
        navText: (isActive) => ({
            fontSize: '15px',
            fontWeight: isActive ? 600 : 500,
        }),
        modalOverlay: {
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
        },
        modalContent: {
            background: '#151522',
            padding: '40px',
            borderRadius: '24px',
            border: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center',
            position: 'relative',
            width: '400px',
        }
    };

    return (
        <div style={styles.container}>
            <img src={rightBg} style={styles.bgImage} alt="" />
            <div style={styles.content}>
                <div style={styles.topPill}>Thomas A. Anderson</div>

                <div style={styles.headerLabel}>My space</div>
                <div style={styles.subLabel}>Everything<br />you own</div>

                <nav style={{ display: 'flex', flexDirection: 'column', width: '100%', marginTop: '10px' }}>
                    {rightMenu.map(item => {
                        const isActive = activeTab === item.id;
                        const isHovered = hovered === item.id;
                        const isProfile = item.id === 'Profile';

                        return (
                            <motion.div
                                key={item.id}
                                style={styles.navRow(isActive, isHovered)}
                                onClick={() => setActiveTab(item.id)}
                                onMouseEnter={() => setHovered(item.id)}
                                onMouseLeave={() => setHovered(null)}
                                whileTap={{ scale: 0.97 }}
                            >
                                <span style={styles.navText(isActive)}>{item.id}</span>
                                <div
                                    style={styles.iconBox(isActive, isProfile)}
                                    onClick={isProfile ? handleAvatarClick : undefined}
                                >
                                    {item.icon}
                                </div>
                            </motion.div>
                        );
                    })}
                </nav>
            </div>

            <AnimatePresence>
                {isProfileOpen && (
                    <motion.div
                        style={styles.modalOverlay}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => setIsProfileOpen(false)}
                    >
                        <motion.div
                            style={styles.modalContent}
                            initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                            onClick={e => e.stopPropagation()}
                        >
                            <button style={{ position: 'absolute', top: 20, right: 20, background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }} onClick={() => setIsProfileOpen(false)}>
                                <X size={24} />
                            </button>
                            <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'linear-gradient(135deg, #e879f9, #a855f7)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={60} color="#11111a" />
                            </div>
                            <h2 style={{ color: '#fff', marginBottom: 10 }}>Thomas A. Anderson</h2>
                            <p style={{ color: '#5b5c7e' }}>Active Files & Chat History Viewer</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SidebarRight;