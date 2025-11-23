import React, { useState, useEffect } from 'react';
import { Wifi, Volume2, Battery, Calendar, Terminal, Folder, Layout } from 'lucide-react';

const TopBar = ({ windows = [], activeId, onFocus, currentTheme, setTheme }) => {
    const [time, setTime] = useState(new Date());
    const [wifi, setWifi] = useState(true);
    const [volume, setVolume] = useState(65);
    const [battery, setBattery] = useState(98);

    const toggleTheme = () => {
        const themes = ['hacker', 'nord', 'vaporwave'];
        const nextIndex = (themes.indexOf(currentTheme) + 1) % themes.length;
        setTheme(themes[nextIndex]);
    };

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    return (
        <div style={{
            height: '32px',
            backgroundColor: 'var(--nord0)',
            borderBottom: '2px solid var(--nord1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 1rem',
            fontSize: '0.9rem',
            userSelect: 'none',
            color: 'var(--nord4)'
        }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--nord8)' }}>
                    <Layout size={16} />
                    <span>{windows.length}</span>
                </div>
                <div style={{ color: 'var(--nord3)' }}>|</div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {windows.map(win => (
                        <div
                            key={win.id}
                            onClick={() => onFocus(win.id)}
                            style={{
                                cursor: 'pointer',
                                color: activeId === win.id ? 'var(--nord8)' : (win.minimized ? 'var(--nord3)' : 'var(--nord4)'),
                                fontWeight: activeId === win.id ? 'bold' : 'normal',
                                textDecoration: win.minimized ? 'line-through' : 'none',
                                opacity: win.minimized ? 0.7 : 1
                            }}
                        >
                            [{win.title}]
                        </div>
                    ))}
                    {windows.length === 0 && <span style={{ color: 'var(--nord3)' }}>[Empty]</span>}
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div
                    onClick={toggleTheme}
                    style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer', border: '1px solid var(--nord8)', padding: '0 0.5rem', borderRadius: '4px' }}
                >
                    <span style={{ textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>{currentTheme}</span>
                </div>

                <div
                    onClick={() => setWifi(!wifi)}
                    style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer', opacity: wifi ? 1 : 0.5 }}
                >
                    <Wifi size={16} color={wifi ? "var(--nord7)" : "var(--nord11)"} />
                    <span>{wifi ? "en0" : "off"}</span>
                </div>
                <div
                    onClick={() => setVolume(v => v === 0 ? 65 : 0)}
                    style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer' }}
                >
                    <Volume2 size={16} color={volume > 0 ? "var(--nord9)" : "var(--nord3)"} />
                    <span>{volume}%</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Battery size={16} color="var(--nord14)" />
                    <span>{battery}%</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', backgroundColor: 'var(--nord1)', padding: '0 0.5rem', borderRadius: '4px' }}>
                    <Calendar size={16} color="var(--nord13)" />
                    <span>{formatDate(time)} {formatTime(time)}</span>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
