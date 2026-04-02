import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowUpCircle, Save, Maximize2, RefreshCw, Download, X, Plus } from 'lucide-react';

const InteractiveSlider = ({ label, value, onChange }) => (
    <div style={{ marginBottom: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#fff', marginBottom: '8px' }}>
            <span>{label}</span>
            <span style={{ color: '#5b5c7e' }}>{value}%</span>
        </div>
        <div style={{ position: 'relative', height: '6px', width: '100%', background: '#252538', borderRadius: '10px' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${value}%`, background: 'linear-gradient(90deg, #C772DD, #8B5CF6)', borderRadius: '10px', boxShadow: '0 0 10px rgba(199, 114, 221, 0.4)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', left: `calc(${value}% - 6px)`, top: '-3px', width: '12px', height: '12px', background: '#fff', borderRadius: '50%', boxShadow: '0 0 10px rgba(255,255,255,0.8)', pointerEvents: 'none' }} />
            <input
                type="range" min="0" max="100" value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer', margin: 0 }}
            />
        </div>
    </div>
);

const MainWorkspace = () => {
    const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800");
    const [isFullScreen, setIsFullScreen] = useState(false);

    const [creativity, setCreativity] = useState(30);
    const [detail, setDetail] = useState(55);
    const [strength, setStrength] = useState(90);
    const [ratio, setRatio] = useState(70);

    const styles = {
        container: {
            flex: 1,
            minWidth: 0,
            padding: '0 40px',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
        },
        header: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '30px',
        },
        title: {
            fontSize: '32px',
            fontWeight: 600,
            margin: '0 0 8px 0',
        },
        subtitle: {
            fontSize: '12px',
            color: '#5b5c7e',
            margin: 0,
            maxWidth: '300px',
            lineHeight: 1.4,
        },
        modelSelect: {
            background: '#181824',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '100px',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: '1fr 1.6fr',
            gap: '24px',
            flex: 1,
            minHeight: 0,
        },
        controlsCol: {
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            minWidth: 0,
        },
        promptBox: {
            background: '#151522',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '16px',
            padding: '16px',
            flexShrink: 0,
        },
        textarea: {
            width: '100%',
            height: '100px',
            background: 'transparent',
            border: 'none',
            color: '#fff',
            fontSize: '13px',
            resize: 'none',
            outline: 'none',
            marginTop: '8px',
        },
        btnGenerate: {
            width: '100%',
            padding: '16px',
            background: 'linear-gradient(90deg, #6366f1, #a855f7)',
            border: 'none',
            borderRadius: '16px',
            color: '#fff',
            fontWeight: 600,
            fontSize: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(168, 85, 247, 0.3)',
        },
        actionRow: {
            display: 'flex',
            gap: '12px',
        },
        btnOutline: {
            flex: 1,
            padding: '12px',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '16px',
            color: '#fff',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
        },
        previewCol: {
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            minWidth: 0,
        },
        mainImageContainer: {
            background: '#000',
            borderRadius: '16px',
            flex: 1,
            minHeight: '300px',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.05)',
        },
        imageOverlay: {
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            right: '16px',
            display: 'flex',
            justifyContent: 'space-between',
        },
        btnRefine: {
            background: 'rgba(21, 21, 34, 0.8)',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '10px 20px',
            borderRadius: '12px',
            color: '#fff',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
        },
        btnDownload: {
            background: 'linear-gradient(90deg, #6366f1, #a855f7)',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '12px',
            color: '#fff',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
        },
        historySection: {
            background: '#151522',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '16px',
            padding: '16px',
        },
        historyGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '12px',
            marginTop: '12px',
        },
        bottomIcons: {
            display: 'flex',
            gap: '10px',
            marginTop: 'auto',
            paddingTop: '20px'
        },
        iconSquare: {
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: '#181824',
            border: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#5b5c7e',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 600,
        },
        fullScreenModal: {
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.95)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backdropFilter: 'blur(10px)',
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Nano Banana Pro</h1>
                    <p style={styles.subtitle}>Here is a brief guide to using this aggregator.<br />The guide should be short and clear.</p>
                </div>
                <div style={styles.modelSelect}>
                    <span>Model</span>
                    <div style={{ background: '#8B5CF6', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>v</div>
                </div>
            </div>

            <div style={styles.grid}>
                <div style={styles.controlsCol}>
                    <div style={styles.promptBox}>
                        <span style={styles.promptLabel}>Text prompt</span>
                        <textarea style={styles.textarea} defaultValue="Cyberpunk city, neon lights, high quality 8k render..." />
                    </div>

                    <div style={{ marginTop: '10px' }}>
                        <InteractiveSlider label="Creativity" value={creativity} onChange={setCreativity} />
                        <InteractiveSlider label="Detail" value={detail} onChange={setDetail} />
                        <InteractiveSlider label="Style Strength" value={strength} onChange={setStrength} />
                        <InteractiveSlider label="Aspect Ratio" value={ratio} onChange={setRatio} />
                    </div>

                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={styles.btnGenerate}>
                        <Sparkles size={18} /> Generate
                    </motion.button>

                    <div style={styles.actionRow}>
                        <motion.button whileHover={{ background: 'rgba(255,255,255,0.05)' }} style={styles.btnOutline}>
                            <ArrowUpCircle size={16} /> Upscale
                        </motion.button>
                        <motion.button whileHover={{ background: 'rgba(255,255,255,0.05)' }} style={styles.btnOutline}>
                            <Save size={16} /> Save
                        </motion.button>
                    </div>

                    <div style={styles.bottomIcons}>
                        {['?', '?', '?', '?'].map((char, idx) => (
                            <motion.div key={idx} whileHover={{ scale: 1.1 }} style={styles.iconSquare}>{char}</motion.div>
                        ))}
                        <motion.div whileHover={{ scale: 1.1 }} style={{ ...styles.iconSquare, background: '#8B5CF6', color: '#fff', border: 'none' }}>
                            <Plus size={16} />
                        </motion.div>
                    </div>
                </div>

                <div style={styles.previewCol}>
                    <div style={styles.mainImageContainer}>
                        <img src={imageUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Generated" />
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            style={{ position: 'absolute', top: '16px', right: '16px', cursor: 'pointer', background: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '8px' }}
                            onClick={() => setIsFullScreen(true)}
                        >
                            <Maximize2 size={16} color="#fff" />
                        </motion.div>

                        <div style={styles.imageOverlay}>
                            <motion.button whileHover={{ scale: 1.05 }} style={styles.btnRefine}>
                                <RefreshCw size={14} /> Refine
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.05 }} style={styles.btnDownload}>
                                <Download size={14} /> Download
                            </motion.button>
                        </div>
                    </div>

                    <div style={styles.historySection}>
                        <span style={{ fontSize: '12px', color: '#fff' }}>History / <span style={{ color: '#5b5c7e' }}>References</span></span>
                        <div style={styles.historyGrid}>
                            {[1, 2, 3, 4].map(i => (
                                <img key={i} src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800" style={{ width: '100%', aspectRatio: '1', borderRadius: '8px', objectFit: 'cover' }} alt="History" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isFullScreen && (
                    <motion.div
                        style={styles.fullScreenModal}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => setIsFullScreen(false)}
                    >
                        <motion.img
                            src={imageUrl}
                            style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: '16px', boxShadow: '0 0 50px rgba(139, 92, 246, 0.3)' }}
                            initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                        />
                        <button style={{ position: 'absolute', top: '30px', right: '30px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', color: '#fff', cursor: 'pointer' }}>
                            <X size={20} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MainWorkspace;