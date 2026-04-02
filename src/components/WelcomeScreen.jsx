import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import doorImg from '../assets/door.png'; // Убедись, что путь верный

const WelcomeScreen = () => {
    const [isOpened, setIsOpened] = useState(false);
    const navigate = useNavigate();

    const handleOpenDoor = () => {
        if (isOpened) return;
        setIsOpened(true);
        // Ждем пока анимация погружения в свет завершится, затем делаем переход
        setTimeout(() => navigate('/auth'), 1500);
    };

    const styles = {
        container: {
            width: '100vw',
            height: '100vh',
            background: 'radial-gradient(circle at center, #2A2B4A 0%, #11111A 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: "'Inter', sans-serif",
        },
        header: {
            position: 'absolute',
            top: '15%',
            textAlign: 'center',
            zIndex: 10,
        },
        logoText: {
            fontSize: '64px',
            fontWeight: 700,
            letterSpacing: '2px',
            background: 'linear-gradient(90deg, #5B8DEF, #C772DD)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0 0 8px 0',
        },
        subtitle: {
            fontSize: '18px',
            color: '#7b7c9e',
            fontWeight: 400,
            margin: 0,
        },
        doorArea: {
            display: 'flex',
            alignItems: 'center',
            gap: '16px', // Прям рядом с текстом
            marginTop: '50px',
            zIndex: 10,
        },
        doorText: {
            fontSize: '40px',
            fontWeight: 600,
            lineHeight: 1.2,
            color: '#fff',
            textAlign: 'right',
            letterSpacing: '1px',
        },
        scene: {
            perspective: '1500px', // Добавляем глубину для 3D
            position: 'relative',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        },
        lightPortal: {
            position: 'absolute',
            top: '2%',
            left: '2%',
            width: '96%',
            height: '96%',
            background: '#ffffff',
            boxShadow: '0 0 80px 40px #ffffff, 0 0 120px 60px #ffffff',
            zIndex: 1, // Свет находится за дверью
            borderRadius: '10px',
        },
        doorImage: {
            height: '380px',
            width: 'auto',
            transformOrigin: 'right center', // Петли справа, так как ручка слева
            transformStyle: 'preserve-3d',
            zIndex: 2,
            position: 'relative',
            filter: 'drop-shadow(-10px 0px 20px rgba(0,0,0,0.5))',
        },
        whiteFlash: {
            position: 'fixed',
            inset: 0,
            background: '#ffffff',
            zIndex: 999,
            pointerEvents: 'none',
        }
    };

    return (
        <motion.div
            style={styles.container}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            {/* Анимация появления заголовка */}
            <motion.div
                style={styles.header}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
                <h1 style={styles.logoText}>NEURONAFT</h1>
                <p style={styles.subtitle}>Get the tools to upgrade your mind</p>
            </motion.div>

            {/* Контейнер с текстом и 3D-дверью */}
            <motion.div
                style={styles.doorArea}
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
                <div style={styles.doorText}>OPEN<br />THE<br />DOOR</div>

                {/* 3D Сцена */}
                <motion.div
                    style={styles.scene}
                    onClick={handleOpenDoor}
                    whileHover={!isOpened ? { scale: 1.05 } : {}}
                    whileTap={!isOpened ? { scale: 0.95 } : {}}
                >
                    {/* Портал со светом, который разрастается */}
                    <motion.div
                        style={styles.lightPortal}
                        initial={{ opacity: 0, scale: 1 }}
                        animate={{
                            opacity: isOpened ? [0, 1, 1] : 0,
                            scale: isOpened ? [1, 1.2, 50] : 1
                        }}
                        transition={{ duration: 1.4, ease: "easeInOut" }}
                    />

                    {/* Сама дверь, которая открывается внутрь */}
                    <motion.img
                        src={doorImg}
                        alt="Door"
                        style={styles.doorImage}
                        animate={{
                            rotateY: isOpened ? -105 : 0, // Дверь распахивается внутрь
                            filter: isOpened ? 'brightness(1.5) drop-shadow(0 0 0 transparent)' : 'brightness(1) drop-shadow(-10px 0px 20px rgba(0,0,0,0.5))'
                        }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                    />
                </motion.div>
            </motion.div>

            {/* Финальная белая вспышка на весь экран для плавного перехода */}
            <AnimatePresence>
                {isOpened && (
                    <motion.div
                        style={styles.whiteFlash}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default WelcomeScreen;