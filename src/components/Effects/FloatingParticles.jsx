import React from 'react';
import { motion } from 'framer-motion';

const FloatingParticles = ({ theme }) => {
    const particleCount = 30;

    const getParticleColor = () => {
        switch (theme) {
            case 'hacker':
                return '#00ff41';
            case 'vaporwave':
                return '#ff00ff';
            case 'nord':
                return '#88c0d0';
            default:
                return '#00ff41';
        }
    };

    const particles = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5
    }));

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 1,
            overflow: 'hidden'
        }}>
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    style={{
                        position: 'absolute',
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        width: particle.size,
                        height: particle.size,
                        borderRadius: '50%',
                        backgroundColor: getParticleColor(),
                        boxShadow: `0 0 ${particle.size * 2}px ${getParticleColor()}`
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.8, 0.2],
                        scale: [1, 1.2, 1]
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        delay: particle.delay,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingParticles;
