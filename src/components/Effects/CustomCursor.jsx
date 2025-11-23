import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = ({ theme = 'hacker' }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [trail, setTrail] = useState([]);
    const trailRef = useRef([]);

    // Theme-based colors
    const getThemeColors = () => {
        switch (theme) {
            case 'hacker':
                return {
                    trail: ['rgba(0, 255, 100, 1)', 'rgba(0, 255, 150, 0.9)', 'rgba(0, 200, 100, 0.7)', 'rgba(0, 150, 80, 0.5)'],
                    glow: 'rgba(0, 255, 150, 0.8)'
                };
            case 'vaporwave':
                return {
                    trail: ['rgba(255, 0, 255, 1)', 'rgba(255, 100, 255, 0.9)', 'rgba(200, 0, 255, 0.7)', 'rgba(150, 0, 200, 0.5)'],
                    glow: 'rgba(255, 0, 255, 0.8)'
                };
            case 'nord':
                return {
                    trail: ['rgba(136, 192, 208, 1)', 'rgba(129, 161, 193, 0.9)', 'rgba(94, 129, 172, 0.7)', 'rgba(70, 100, 140, 0.5)'],
                    glow: 'rgba(136, 192, 208, 0.8)'
                };
            default:
                return {
                    trail: ['rgba(255, 255, 100, 1)', 'rgba(255, 150, 0, 0.9)', 'rgba(255, 80, 0, 0.7)', 'rgba(255, 0, 0, 0.5)'],
                    glow: 'rgba(255, 100, 0, 0.8)'
                };
        }
    };

    const colors = getThemeColors();

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });

            const newTrailPoint = {
                x: e.clientX,
                y: e.clientY,
                id: Date.now() + Math.random()
            };

            trailRef.current = [...trailRef.current, newTrailPoint].slice(-50);
            setTrail(trailRef.current);
        };

        window.addEventListener('mousemove', handleMouseMove);

        const interval = setInterval(() => {
            if (trailRef.current.length > 0) {
                trailRef.current = trailRef.current.slice(1);
                setTrail([...trailRef.current]);
            }
        }, 20);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            clearInterval(interval);
        };
    }, []);

    return (
        <>
            <style>{`
                * {
                    cursor: none !important;
                }
            `}</style>

            {/* Theme-Based Trails */}
            {trail.map((point, index) => {
                const opacity = (index + 1) / trail.length;
                const size = 10 + (index / trail.length) * 45;

                return (
                    <motion.div
                        key={point.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: opacity, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        style={{
                            position: 'fixed',
                            left: point.x,
                            top: point.y,
                            width: size,
                            height: size,
                            borderRadius: '50%',
                            background: `radial-gradient(circle, 
                                ${colors.trail[0].replace('1)', `${opacity})`)} 0%, 
                                ${colors.trail[1].replace('0.9)', `${opacity * 0.9})`)} 20%,
                                ${colors.trail[2].replace('0.7)', `${opacity * 0.7})`)} 50%,
                                ${colors.trail[3].replace('0.5)', `${opacity * 0.5})`)} 80%, 
                                transparent 100%)`,
                            pointerEvents: 'none',
                            zIndex: 9998,
                            transform: 'translate(-50%, -50%)',
                            filter: 'blur(5px)',
                            mixBlendMode: 'screen',
                            boxShadow: `
                                0 0 ${size * 1.5}px ${colors.glow},
                                0 0 ${size * 2.5}px ${colors.glow}
                            `
                        }}
                    />
                );
            })}

            {/* Ultra-Fast Linear Globe - No Rotation */}
            <div
                style={{
                    position: 'fixed',
                    left: position.x,
                    top: position.y,
                    width: '10px',
                    height: '10px',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    transform: 'translate(-50%, -50%)',
                    transition: 'none', // Instant movement
                }}
            >
                {/* Fast Pulsing Ring */}
                <motion.div
                    animate={{
                        scale: [1, 2.2, 1],
                        opacity: [0.9, 1, 0.9]
                    }}
                    transition={{
                        duration: 0.3,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        border: '1px solid var(--nord8)',
                        boxShadow: '0 0 12px var(--glow-color)'
                    }}
                />

                {/* Static Globe - No Rotation */}
                <div
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        background: `radial-gradient(circle at 30% 30%, 
                            var(--nord8) 0%, 
                            var(--nord9) 40%, 
                            var(--nord10) 100%)`,
                        boxShadow: `
                            0 0 20px var(--glow-color),
                            0 0 35px var(--glow-color),
                            inset -2px -2px 4px rgba(0, 0, 0, 0.6),
                            inset 2px 2px 4px rgba(255, 255, 255, 0.5)
                        `,
                        border: '1px solid rgba(255, 255, 255, 0.5)'
                    }}
                >
                    {/* Fast Pulsing Sparkle */}
                    <motion.div
                        animate={{
                            scale: [0.5, 1.3, 0.5],
                            opacity: [0.6, 1, 0.6]
                        }}
                        transition={{
                            duration: 0.4,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        style={{
                            position: 'absolute',
                            width: '50%',
                            height: '50%',
                            top: '25%',
                            left: '25%',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(255, 255, 255, 1) 0%, transparent 70%)',
                            filter: 'blur(1px)'
                        }}
                    />
                </div>
            </div>
        </>
    );
};

export default CustomCursor;
