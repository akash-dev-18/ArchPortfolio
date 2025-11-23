import React, { useState } from 'react';
import { Folder, FileText, ArrowLeft } from 'lucide-react';
import { fileSystem } from '../Terminal/commands';

const FileManager = () => {
    const [currentPath, setCurrentPath] = useState(['~']);

    const getCurrentDir = () => {
        let current = fileSystem['~'];
        for (let i = 1; i < currentPath.length; i++) {
            current = current.children[currentPath[i]];
        }
        return current;
    };

    const handleNavigate = (name, type) => {
        if (type === 'dir') {
            setCurrentPath([...currentPath, name]);
        } else {
            // Open file (for now just alert or log)
            console.log("Opening file:", name);
        }
    };

    const handleUp = () => {
        if (currentPath.length > 1) {
            setCurrentPath(currentPath.slice(0, -1));
        }
    };

    const currentDir = getCurrentDir();

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', color: 'var(--nord4)' }}>
            <div style={{ padding: '0.5rem', borderBottom: '1px solid var(--nord3)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                    onClick={handleUp}
                    disabled={currentPath.length === 1}
                    style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', opacity: currentPath.length === 1 ? 0.5 : 1 }}
                >
                    <ArrowLeft size={16} />
                </button>
                <span>{currentPath.join('/')}</span>
            </div>

            <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '1rem' }}>
                {currentDir.children && Object.entries(currentDir.children).map(([name, item]) => (
                    <div
                        key={name}
                        onClick={() => handleNavigate(name, item.type)}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            cursor: 'pointer',
                            padding: '0.5rem',
                            borderRadius: '4px'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--nord2)'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                        {item.type === 'dir' ? (
                            <Folder size={48} color="var(--nord8)" />
                        ) : (
                            <FileText size={48} color="var(--nord9)" />
                        )}
                        <span style={{ marginTop: '0.5rem', textAlign: 'center', fontSize: '0.9rem' }}>{name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FileManager;
