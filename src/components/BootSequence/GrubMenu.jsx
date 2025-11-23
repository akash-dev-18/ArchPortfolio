import React, { useEffect, useState } from 'react';

const GrubMenu = ({ onBoot }) => {
    const [timeLeft, setTimeLeft] = useState(5);
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    onBoot();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        const handleKeyDown = (e) => {
            if (e.key === 'Enter') {
                clearInterval(timer);
                onBoot();
            }
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                setSelectedIndex(prev => prev === 0 ? 1 : 0);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            clearInterval(timer);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onBoot]);

    return (
        <div style={{
            backgroundColor: '#000',
            color: '#ccc',
            fontFamily: "'Courier New', monospace",
            height: '100vh',
            padding: '4rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            <div style={{
                border: '4px double #ccc',
                padding: '2rem',
                width: '800px',
                maxWidth: '90%'
            }}>
                <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>GNU GRUB  version 2.06</h1>

                <div style={{
                    border: '1px solid #ccc',
                    padding: '1rem',
                    minHeight: '200px',
                    backgroundColor: '#000'
                }}>
                    <div style={{
                        backgroundColor: selectedIndex === 0 ? '#ccc' : 'transparent',
                        color: selectedIndex === 0 ? '#000' : '#ccc',
                        padding: '2px 5px'
                    }}>
                        *Arch Linux
                    </div>
                    <div style={{
                        backgroundColor: selectedIndex === 1 ? '#ccc' : 'transparent',
                        color: selectedIndex === 1 ? '#000' : '#ccc',
                        padding: '2px 5px'
                    }}>
                        Advanced options for Arch Linux
                    </div>
                </div>

                <div style={{ marginTop: '2rem', fontSize: '0.9rem' }}>
                    Use the &uarr; and &darr; keys to select which entry is highlighted.<br />
                    Press enter to boot the selected OS, 'e' to edit the commands<br />
                    before booting or 'c' for a command-line.
                </div>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    The highlighted entry will be executed automatically in {timeLeft}s.
                </div>
            </div>
        </div>
    );
};

export default GrubMenu;
