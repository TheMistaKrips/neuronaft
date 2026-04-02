import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Apple, Globe, Layout, Sparkles } from 'lucide-react';

const AuthScreen = () => {
    const [activeSlide, setActiveSlide] = useState(2);
    const [hoveredButtonId, setHoveredButtonId] = useState(null);
    const [hoveredSlideId, setHoveredSlideId] = useState(null);
    const navigate = useNavigate();

    // Временная заглушка для картинки, которая будет меняться
    const loginImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000";

    const slides = [
        { id: 1, title: 'Higgsfield Soul', desc: 'Create AI videos from text' },
        { id: 2, title: 'Kling 3.0', desc: 'Next generation video synthesis' },
        { id: 3, title: 'Nano Banana Pro', desc: 'Edit and regenerate image areas' },
        { id: 4, title: 'Cinematic App', desc: 'Professional color grading AI' },
    ];

    const authButtons = [
        { id: 'Google', icon: <Globe size={18} color="#4285F4" />, text: 'Continue with Google' },
        { id: 'Apple', icon: <Apple size={18} />, text: 'Continue with Apple' },
        { id: 'Microsoft', icon: <Layout size={18} color="#00a4ef" />, text: 'Continue with Microsoft' },
        { id: 'Email', icon: <Mail size={18} />, text: 'Continue with Email' },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const handleLogin = (provider) => {
        // ... твой Auth логика ...
        navigate('/dashboard');
    };

    const styles = {
        container: {
            width: '100vw',
            height: '100vh',
            backgroundColor: '#11111A',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: "'Inter', sans-serif",
            overflow: 'hidden',
        },
        card: {
            width: '1160px',
            height: '760px',
            backgroundColor: '#151522',
            borderRadius: '24px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            overflow: 'hidden',
            border: '1px solid #2A2A3E',
        },
        sliderSection: {
            flex: 1,
            position: 'relative',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
        },
        imageContainer: {
            position: 'absolute',
            inset: '24px',
            borderRadius: '16px',
            overflow: 'hidden',
        },
        sliderImage: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
        },
        overlay: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '50%',
            background: 'linear-gradient(to top, rgba(15, 15, 25, 0.9) 0%, transparent 100%)',
        },
        textContent: {
            position: 'absolute',
            bottom: '80px',
            left: '30px',
            right: '30px',
            zIndex: 2,
        },
        slideTitle: {
            fontSize: '40px',
            fontWeight: 600,
            color: '#fff',
            margin: '0 0 8px 0',
        },
        slideDesc: {
            fontSize: '16px',
            color: '#7b7c9e',
            maxWidth: '80%',
            margin: 0,
        },
        progressContainer: {
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            gap: '12px',
            marginBottom: '10px',
            padding: '0 10px',
        },
        progressItem: {
            flex: 1,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
        },
        progressLabel: (isActive, isHovered) => ({
            fontSize: '12px',
            color: isActive || isHovered ? '#fff' : '#5b5c7e',
            transition: 'color 0.3s',
            whiteSpace: 'nowrap',
        }),
        progressTrack: {
            height: '4px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '4px',
            overflow: 'hidden',
        },
        progressFill: {
            height: '100%',
            backgroundColor: '#8B5CF6',
            borderRadius: '4px',
        },
        formSection: {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '40px',
            color: '#fff',
        },
        authLogo: {
            textAlign: 'center',
            marginBottom: '40px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
        },
        navBrand: {
            fontWeight: 700,
            fontSize: '20px',
            letterSpacing: '1px',
            background: 'linear-gradient(90deg, #5B8DEF, #C772DD)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
        },
        welcomeTitle: {
            fontSize: '28px',
            fontWeight: 600,
            margin: '0 0 8px 0',
        },
        welcomeSubtitle: {
            fontSize: '14px',
            color: '#7b7c9e',
            margin: 0,
        },
        btnGroup: {
            width: '100%',
            maxWidth: '320px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
        },
        authBtn: (isHovered) => ({
            background: isHovered ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            border: isHovered ? '1px solid #7b7c9e' : '1px solid #3a3b58',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            cursor: 'pointer',
            transition: 'border-color 0.2s, background 0.2s',
        }),
        divider: {
            display: 'flex',
            alignItems: 'center',
            textAlign: 'center',
            color: '#5b5c7e',
            fontSize: '12px',
            margin: '10px 0',
            width: '100%',
        },
        dividerLine: {
            flex: 1,
            borderBottom: '1px solid #3a3b58',
        }
    };

    return (
        <motion.div style={styles.container} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={styles.card}>
                {/* Left Side: Slider */}
                <div style={styles.sliderSection}>
                    <div style={styles.imageContainer}>
                        <img src={loginImage} alt="Slider" style={styles.sliderImage} />
                        <div style={styles.overlay} />
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSlide}
                            style={styles.textContent}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        >
                            <h2 style={styles.slideTitle}>{slides[activeSlide].title}</h2>
                            <p style={styles.slideDesc}>{slides[activeSlide].desc}</p>
                        </motion.div>
                    </AnimatePresence>

                    <div style={styles.progressContainer}>
                        {slides.map((slide, index) => (
                            <div
                                key={slide.id}
                                style={styles.progressItem}
                                onClick={() => setActiveSlide(index)}
                                onMouseEnter={() => setHoveredSlideId(slide.id)}
                                onMouseLeave={() => setHoveredSlideId(null)}
                            >
                                <span style={styles.progressLabel(activeSlide === index, hoveredSlideId === slide.id)}>
                                    {slide.title}
                                </span>
                                <div style={styles.progressTrack}>
                                    <motion.div
                                        style={styles.progressFill}
                                        initial={{ width: '0%' }}
                                        animate={{ width: activeSlide === index ? '100%' : activeSlide > index ? '100%' : '0%' }}
                                        transition={activeSlide === index ? { duration: 5, ease: "linear" } : { duration: 0 }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side: Form */}
                <div style={styles.formSection}>
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <div style={styles.authLogo}>
                            <Sparkles size={28} color="#C772DD" />
                            <span style={styles.navBrand}>NEURONAFT</span>
                        </div>
                        <h1 style={styles.welcomeTitle}>Welcome to Neuronaft</h1>
                        <p style={styles.welcomeSubtitle}>Sign in and continue creating</p>
                    </div>

                    <div style={styles.btnGroup}>
                        {authButtons.slice(0, 3).map(btn => (
                            <motion.button
                                key={btn.id}
                                style={styles.authBtn(hoveredButtonId === btn.id)}
                                onClick={() => handleLogin(btn.id)}
                                onMouseEnter={() => setHoveredButtonId(btn.id)}
                                onMouseLeave={() => setHoveredButtonId(null)}
                                whileTap={{ scale: 0.98 }}
                            >
                                {btn.icon} {btn.text}
                            </motion.button>
                        ))}

                        <div style={styles.divider}>
                            <div style={styles.dividerLine} />
                            <span style={{ padding: '0 10px' }}>OR</span>
                            <div style={styles.dividerLine} />
                        </div>

                        {authButtons.slice(3).map(btn => (
                            <motion.button
                                key={btn.id}
                                style={styles.authBtn(hoveredButtonId === btn.id)}
                                onClick={() => handleLogin(btn.id)}
                                onMouseEnter={() => setHoveredButtonId(btn.id)}
                                onMouseLeave={() => setHoveredButtonId(null)}
                                whileTap={{ scale: 0.98 }}
                            >
                                {btn.icon} {btn.text}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default AuthScreen;