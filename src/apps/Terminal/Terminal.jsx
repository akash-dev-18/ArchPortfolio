import React, { useState, useEffect, useRef } from 'react';
import { executeCommand } from './commands';

const Terminal = () => {
    const [history, setHistory] = useState([
        { type: 'output', content: 'Welcome to Arch Linux! Type "help" to see available commands.' }
    ]);
    const [input, setInput] = useState('');
    const [currentPath, setCurrentPath] = useState('~');
    const [isAutoTyping, setIsAutoTyping] = useState(true);
    const inputRef = useRef(null);
    const bottomRef = useRef(null);

    // Auto-type neofetch on mount
    useEffect(() => {
        const commandToType = "neofetch";
        let currentIndex = 0;

        const typeChar = () => {
            if (currentIndex < commandToType.length) {
                setInput(commandToType.slice(0, currentIndex + 1));
                currentIndex++;
                setTimeout(typeChar, 100);
            } else {
                setIsAutoTyping(false);
                // Execute the command
                setTimeout(() => {
                    setHistory(prev => [...prev, { type: 'input', content: commandToType, path: '~' }]);
                    executeCommand(commandToType, [], '~', setCurrentPath, setHistory);
                    setInput('');
                }, 300);
            }
        };

        const timer = setTimeout(typeChar, 800); // Start after a short delay
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (inputRef.current && !isAutoTyping) {
            inputRef.current.focus();
        }
    }, [history, isAutoTyping]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [history, input]);

    const handleKeyDown = (e) => {
        if (isAutoTyping) {
            e.preventDefault();
            return;
        }
        if (e.key === 'Enter') {
            const cmd = input.trim();
            setHistory(prev => [...prev, { type: 'input', content: cmd, path: currentPath }]);

            if (cmd) {
                const [command, ...args] = cmd.split(' ');
                executeCommand(command, args, currentPath, setCurrentPath, setHistory);
            }

            setInput('');
        }
    };

    return (
        <div
            style={{
                height: '100%',
                backgroundColor: 'var(--nord0)',
                color: 'var(--nord4)',
                fontFamily: 'var(--font-mono)',
                padding: '0.5rem',
                overflowY: 'auto',
                fontSize: window.innerWidth < 768 ? '0.8rem' : '0.9rem',
                cursor: 'text',
                wordBreak: 'break-word'
            }}
            onClick={() => !isAutoTyping && inputRef.current?.focus()}
        >
            {history.map((entry, i) => (
                <div key={i} style={{ marginBottom: '0.25rem' }}>
                    {entry.type === 'input' ? (
                        <div>
                            <span style={{ color: 'var(--nord14)' }}>[akash@archlinux </span>
                            <span style={{ color: 'var(--nord8)' }}>{entry.path}</span>
                            <span style={{ color: 'var(--nord14)' }}>]$ </span>
                            <span>{entry.content}</span>
                        </div>
                    ) : (
                        entry.type === 'html' ? (
                            <div dangerouslySetInnerHTML={{ __html: entry.content }} />
                        ) : (
                            <div style={{ whiteSpace: 'pre-wrap' }}>{entry.content}</div>
                        )
                    )}
                </div>
            ))}

            <div style={{ display: 'flex' }}>
                <span style={{ color: 'var(--nord14)' }}>[akash@archlinux </span>
                <span style={{ color: 'var(--nord8)' }}>{currentPath}</span>
                <span style={{ color: 'var(--nord14)' }}>]$ </span>
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => !isAutoTyping && setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--nord4)',
                        fontFamily: 'inherit',
                        fontSize: 'inherit',
                        flex: 1,
                        outline: 'none',
                        marginLeft: '0.5rem'
                    }}
                    autoFocus
                    disabled={isAutoTyping}
                />
            </div>
            <div ref={bottomRef} />
        </div>
    );
};

export default Terminal;
