import React, { useState, useEffect } from 'react';
import TopBar from './TopBar';
import WindowManager from './WindowManager';
import MatrixRain from '../Effects/MatrixRain';
import FloatingParticles from '../Effects/FloatingParticles';
import { Terminal as TerminalIcon, Folder, Mail, User, FileText } from 'lucide-react';

const DesktopEnvironment = ({ currentTheme, setTheme }) => {
    const [windows, setWindows] = useState([]);
    const [activeWindowId, setActiveWindowId] = useState(null);

    const openWindow = (app) => {
        const existingWindow = windows.find(w => w.app.type === app.type);
        if (existingWindow) {
            // Restore if minimized, focus if already open
            setWindows(windows.map(w => w.id === existingWindow.id ? { ...w, minimized: false } : w));
            setActiveWindowId(existingWindow.id);
            return;
        }

        const newWindow = {
            id: Date.now(),
            app: app,
            title: app.title,
            minimized: false,
            maximized: false,
        };
        setWindows([...windows, newWindow]);
        setActiveWindowId(newWindow.id);
    };

    const closeWindow = (id) => {
        setWindows(windows.filter(w => w.id !== id));
    };

    const minimizeWindow = (id) => {
        setWindows(windows.map(w => w.id === id ? { ...w, minimized: true } : w));
        setActiveWindowId(null); // Deselect active window
    };

    const focusWindow = (id) => {
        const win = windows.find(w => w.id === id);
        if (win?.minimized) {
            setWindows(windows.map(w => w.id === id ? { ...w, minimized: false } : w));
        }
        setActiveWindowId(id);
    };

    const handleDownloadResume = () => {
        const element = document.createElement("a");
        const file = new Blob(["This is a mock resume for Akash.\n\nSkills: React, Node, Linux.\nExperience: Full Stack Developer."], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "resume.txt";
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
        document.body.removeChild(element);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.metaKey && e.key === 'Enter') {
                openWindow({ type: 'terminal', title: 'Terminal' });
            }
            if (e.metaKey && e.key === 'e') {
                openWindow({ type: 'filemanager', title: 'File Manager' });
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [windows]);

    return (
        <div style={{
            height: '100vh',
            width: '100vw',
            backgroundColor: 'var(--nord0)',
            display: 'flex',
            flexDirection: 'column',
            backgroundImage: 'var(--bg-image)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(46, 52, 64, 0.85)',
                zIndex: 0
            }} />

            {/* Particle Effects */}
            {currentTheme === 'hacker' && <MatrixRain />}
            {currentTheme !== 'hacker' && <FloatingParticles theme={currentTheme} />}

            <div style={{ zIndex: 10, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <TopBar windows={windows} activeId={activeWindowId} onFocus={focusWindow} currentTheme={currentTheme} setTheme={setTheme} />
                <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                    {/* Desktop Icons */}
                    <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', flexDirection: 'column', gap: '20px', zIndex: 5 }}>
                        <div
                            className="desktop-icon"
                            onClick={() => openWindow({ type: 'terminal', title: 'Terminal' })}
                            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', color: 'var(--nord4)' }}
                        >
                            <div style={{ padding: '10px', backgroundColor: 'rgba(59, 66, 82, 0.5)', borderRadius: '8px' }}>
                                <TerminalIcon size={32} color="var(--nord8)" />
                            </div>
                            <span style={{ marginTop: '5px', fontSize: '0.9rem', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>Terminal</span>
                        </div>

                        <div
                            className="desktop-icon"
                            onClick={() => openWindow({ type: 'filemanager', title: 'File Manager' })}
                            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', color: 'var(--nord4)' }}
                        >
                            <div style={{ padding: '10px', backgroundColor: 'rgba(59, 66, 82, 0.5)', borderRadius: '8px' }}>
                                <Folder size={32} color="var(--nord9)" />
                            </div>
                            <span style={{ marginTop: '5px', fontSize: '0.9rem', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>Files</span>
                        </div>

                        <div
                            className="desktop-icon"
                            onClick={() => openWindow({ type: 'about', title: 'About Me' })}
                            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', color: 'var(--nord4)' }}
                        >
                            <div style={{ padding: '10px', backgroundColor: 'rgba(59, 66, 82, 0.5)', borderRadius: '8px' }}>
                                <User size={32} color="var(--nord14)" />
                            </div>
                            <span style={{ marginTop: '5px', fontSize: '0.9rem', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>About</span>
                        </div>

                        <div
                            className="desktop-icon"
                            onClick={() => openWindow({ type: 'contact', title: 'Contact' })}
                            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', color: 'var(--nord4)' }}
                        >
                            <div style={{ padding: '10px', backgroundColor: 'rgba(59, 66, 82, 0.5)', borderRadius: '8px' }}>
                                <Mail size={32} color="var(--nord13)" />
                            </div>
                            <span style={{ marginTop: '5px', fontSize: '0.9rem', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>Contact</span>
                        </div>

                        <div
                            className="desktop-icon"
                            onClick={handleDownloadResume}
                            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', color: 'var(--nord4)' }}
                        >
                            <div style={{ padding: '10px', backgroundColor: 'rgba(59, 66, 82, 0.5)', borderRadius: '8px' }}>
                                <FileText size={32} color="var(--nord12)" />
                            </div>
                            <span style={{ marginTop: '5px', fontSize: '0.9rem', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>Resume</span>
                        </div>
                    </div>

                    <WindowManager
                        windows={windows}
                        activeWindowId={activeWindowId}
                        closeWindow={closeWindow}
                        focusWindow={focusWindow}
                    />
                </div>
            </div>
        </div>
    );
};

export default DesktopEnvironment;
