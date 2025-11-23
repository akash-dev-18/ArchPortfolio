import React from 'react';
import { motion } from 'framer-motion';

const RotatingLogo = () => {
    return (
        <motion.div
            style={{
                position: 'relative',
                width: '120px',
                height: '120px',
                margin: '2rem auto',
                perspective: '1000px'
            }}
            animate={{
                rotateY: [0, 360]
            }}
            transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear"
            }}
        >
            <div style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, var(--nord8) 0%, var(--nord9) 100%)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem',
                fontWeight: 'bold',
                color: 'var(--nord0)',
                boxShadow: `
                    0 0 30px var(--glow-color),
                    0 0 60px var(--glow-color),
                    inset 0 0 20px rgba(255, 255, 255, 0.2)
                `,
                transformStyle: 'preserve-3d',
                position: 'relative'
            }}>
                <span style={{
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}>
                    A
                </span>

                {/* Glow rings */}
                <motion.div
                    style={{
                        position: 'absolute',
                        width: '140%',
                        height: '140%',
                        border: '2px solid var(--nord8)',
                        borderRadius: '50%',
                        opacity: 0.3
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    style={{
                        position: 'absolute',
                        width: '160%',
                        height: '160%',
                        border: '2px solid var(--nord9)',
                        borderRadius: '50%',
                        opacity: 0.2
                    }}
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                    }}
                />
            </div>
        </motion.div>
    );
};

export default RotatingLogo;
