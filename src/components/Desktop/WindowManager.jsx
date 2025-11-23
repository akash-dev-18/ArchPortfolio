import React, { useState, useEffect } from 'react';
import { X, Minus, Square } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring, useDragControls } from 'framer-motion';
import Terminal from '../../apps/Terminal/Terminal';
import FileManager from '../../apps/FileManager/FileManager';
import Contact from '../../apps/Contact/Contact';
import About from '../../apps/About/About';

const Window = ({ id, title, children, onClose, onMinimize, onMaximize, isActive, onFocus }) => {
    const [isMaximized, setIsMaximized] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [size, setSize] = useState({
        width: Math.min(600, window.innerWidth - 40),
        height: Math.min(400, window.innerHeight - 100)
    });
    const dragControls = useDragControls();

    // 3D Tilt Effect (disabled during drag/resize for performance)
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [0, 400], [5, -5]);
    const rotateY = useTransform(x, [0, 600], [-5, 5]);

    // Reduced spring stiffness for smoother performance
    const springConfig = { damping: 30, stiffness: 200 };
    const springRotateX = useSpring(rotateX, springConfig);
    const springRotateY = useSpring(rotateY, springConfig);

    const handleMouseMove = (e) => {
        if (isDragging || isResizing) return; // Skip 3D effect during interaction
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left);
        y.set(e.clientY - rect.top);
    };

    const handleMouseLeave = () => {
        x.set(size.width / 2);
        y.set(size.height / 2);
    };

    const toggleMaximize = () => {
        setIsMaximized(!isMaximized);
        onMaximize(!isMaximized);
    };

    const handleResizeStart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsResizing(true);

        if (isMaximized) {
            setIsMaximized(false);
            onMaximize(false);
            setSize({ width: window.innerWidth, height: window.innerHeight });
        }

        const startX = e.clientX;
        const startY = e.clientY;
        const startWidth = isMaximized ? window.innerWidth : size.width;
        const startHeight = isMaximized ? window.innerHeight : size.height;

        const handlePointerMove = (moveEvent) => {
            const newWidth = Math.max(300, startWidth + (moveEvent.clientX - startX));
            const newHeight = Math.max(200, startHeight + (moveEvent.clientY - startY));
            setSize({ width: newWidth, height: newHeight });
        };

        const handlePointerUp = () => {
            setIsResizing(false);
            document.removeEventListener('pointermove', handlePointerMove);
            document.removeEventListener('pointerup', handlePointerUp);
        };

        document.addEventListener('pointermove', handlePointerMove);
        document.addEventListener('pointerup', handlePointerUp);
    };

    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
                width: isMaximized ? '100%' : size.width,
                height: isMaximized ? '100%' : size.height,
                top: isMaximized ? 0 : undefined,
                left: isMaximized ? 0 : undefined,
            }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.1, type: "tween" }}
            className="glass-panel"
            style={{
                position: 'absolute',
                top: isMaximized ? 0 : '50px',
                left: isMaximized ? 0 : '50px',
                backgroundColor: 'rgba(46, 52, 64, 0.95)',
                borderRadius: isMaximized ? 0 : '4px',
                display: 'flex',
                flexDirection: 'column',
                zIndex: isActive ? 10 : 1,
                perspective: 1000,
                rotateX: (isMaximized || isDragging || isResizing) ? 0 : springRotateX,
                rotateY: (isMaximized || isDragging || isResizing) ? 0 : springRotateY,
                pointerEvents: 'auto',
                willChange: isDragging || isResizing ? 'transform' : 'auto'
            }}
            onClick={onFocus}
            drag
            dragListener={false}
            dragControls={dragControls}
            dragMomentum={false}
            dragElastic={0}
            dragTransition={{ power: 0, timeConstant: 0 }}
            onDragStart={(event, info) => {
                setIsDragging(true);
                if (isMaximized) {
                    setIsMaximized(false);
                    onMaximize(false);
                    const newX = info.point.x - (size.width / 2) - 50;
                    const newY = info.point.y - 20 - 50;
                    x.set(newX);
                    y.set(newY);
                }
            }}
            onDragEnd={() => setIsDragging(false)}
            onMouseMove={!isMaximized ? handleMouseMove : undefined}
            onMouseLeave={!isMaximized ? handleMouseLeave : undefined}
        >
            {/* Title Bar with macOS-style controls */}
            <div
                onPointerDown={(e) => {
                    dragControls.start(e);
                }}
                onDoubleClick={toggleMaximize}
                style={{
                    height: '40px',
                    background: isActive
                        ? 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)'
                        : 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 100%)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0 1rem',
                    cursor: isMaximized ? 'default' : 'grab',
                    userSelect: 'none',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    touchAction: 'none',
                    backdropFilter: 'blur(10px)'
                }}
            >
                {/* macOS Traffic Light Buttons */}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div
                        onClick={(e) => { e.stopPropagation(); onClose(); }}
                        className="macos-button"
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            background: '#ff5f57',
                            border: '0.5px solid rgba(0,0,0,0.2)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#ff4136';
                            e.currentTarget.innerHTML = '×';
                            e.currentTarget.style.fontSize = '14px';
                            e.currentTarget.style.color = '#8b0000';
                            e.currentTarget.style.fontWeight = 'bold';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = '#ff5f57';
                            e.currentTarget.innerHTML = '';
                        }}
                    />
                    <div
                        onClick={(e) => { e.stopPropagation(); onMinimize(); }}
                        className="macos-button"
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            background: '#ffbd2e',
                            border: '0.5px solid rgba(0,0,0,0.2)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#ffaa00';
                            e.currentTarget.innerHTML = '−';
                            e.currentTarget.style.fontSize = '16px';
                            e.currentTarget.style.color = '#8b6914';
                            e.currentTarget.style.fontWeight = 'bold';
                            e.currentTarget.style.lineHeight = '10px';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = '#ffbd2e';
                            e.currentTarget.innerHTML = '';
                        }}
                    />
                    <div
                        onClick={(e) => { e.stopPropagation(); toggleMaximize(); }}
                        className="macos-button"
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            background: '#28c840',
                            border: '0.5px solid rgba(0,0,0,0.2)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#20a030';
                            e.currentTarget.innerHTML = isMaximized ? '⤓' : '⤢';
                            e.currentTarget.style.fontSize = '10px';
                            e.currentTarget.style.color = '#0d5c1a';
                            e.currentTarget.style.fontWeight = 'bold';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = '#28c840';
                            e.currentTarget.innerHTML = '';
                        }}
                    />
                </div>

                <span style={{
                    fontSize: '0.85rem',
                    color: 'var(--nord4)',
                    fontWeight: '500',
                    opacity: 0.9
                }}>{title}</span>

                <div style={{ width: '60px' }} /> {/* Spacer for centering */}
            </div>

            {/* Content */}
            <div
                onPointerDown={(e) => e.stopPropagation()}
                style={{ flex: 1, overflow: 'hidden', position: 'relative' }}
            >
                {children}
            </div>

            {/* Resize Handle */}
            <div
                onPointerDown={handleResizeStart}
                style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '30px', // Larger hit area
                    height: '30px', // Larger hit area
                    cursor: 'se-resize',
                    zIndex: 20,
                    background: 'linear-gradient(135deg, transparent 50%, var(--nord8) 50%)', // Visible handle
                    borderBottomRightRadius: '4px',
                    opacity: 0.8
                }}
            />
        </motion.div>
    );
};

const WindowManager = ({ windows, activeWindowId, closeWindow, focusWindow, minimizeWindow }) => {
    // Listen for global shortcuts (moved to parent or kept here if props passed)
    // We'll keep shortcuts in parent for consistency

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative', pointerEvents: 'none' }}>
            <AnimatePresence>
                {windows.filter(w => !w.minimized).map((win) => (
                    <Window
                        key={win.id}
                        id={win.id}
                        title={win.title}
                        isActive={activeWindowId === win.id}
                        onFocus={() => focusWindow(win.id)}
                        onClose={() => closeWindow(win.id)}
                        onMinimize={() => minimizeWindow(win.id)}
                        onMaximize={() => { }}
                    >
                        {win.app.type === 'terminal' && <Terminal />}
                        {win.app.type === 'filemanager' && <FileManager />}
                        {win.app.type === 'contact' && <Contact />}
                        {win.app.type === 'about' && <About />}
                    </Window>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default WindowManager;
