// Initial File System State
export const fileSystem = {
    "~": {
        type: "dir",
        children: {
            "projects": {
                type: "dir",
                children: {
                    "portfolio.md": { type: "file", content: "# Portfolio\n\nThis website is my portfolio!" },
                    "agentic-ai.md": { type: "file", content: "# Agentic AI\n\nWorking on advanced AI agents." }
                }
            },
            "about.md": { type: "file", content: "# About Me\n\nI am a full-stack developer who loves Arch Linux." },
            "skills.md": { type: "file", content: "# Skills\n\n- React\n- Node.js\n- Linux\n- Docker" },
            "contact.md": { type: "file", content: "# Contact\n\nEmail: akash@example.com\nGitHub: github.com/akash" }
        }
    }
};

// Helper to resolve path to a node
const resolvePath = (path, currentPath) => {
    let parts = path.split('/').filter(p => p);
    let target = fileSystem["~"]; // Start at root (~)

    // Handle absolute path (start with ~) or relative
    if (path.startsWith('~')) {
        parts = parts.slice(1); // Remove ~
    } else {
        // If relative, we need to traverse from currentPath
        // For simplicity in this demo, we only support direct children or ~ paths
        // But let's try to be a bit smarter
        if (currentPath !== '~') {
            const currentParts = currentPath.split('/').slice(1);
            // This is a simplified resolution, assuming we are only 1 level deep max for now
            // or we just reset to root for simplicity if complex
            if (path === '..') return { node: fileSystem["~"], path: '~' };

            // If we are in a subdir, and path is not .., we assume it's a child of current
            // But current implementation of fileSystem is simple.
            // Let's stick to: if relative, look in current node.
            target = resolvePath(currentPath, '~').node;
        }
    }

    // Traverse
    for (const part of parts) {
        if (part === '.') continue;
        if (part === '..') {
            // Go up (simplified: return root if at top, else...)
            // Since we only have 2 levels max (~ and ~/projects), .. always goes to ~
            return { node: fileSystem["~"], path: '~' };
        }
        if (target.children && target.children[part]) {
            target = target.children[part];
        } else {
            return null;
        }
    }
    return { node: target, path: path.startsWith('~') ? path : (currentPath === '~' ? `~/${path}` : `${currentPath}/${path}`) };
};

const getDir = (path) => {
    if (path === '~') return fileSystem["~"];
    const parts = path.split('/').filter(p => p !== '~');
    let current = fileSystem["~"];
    for (const p of parts) {
        if (current.children && current.children[p]) {
            current = current.children[p];
        } else {
            return null;
        }
    }
    return current;
};

export const executeCommand = (cmd, args, currentPath, setPath, setHistory) => {
    const addToHistory = (text, type = 'output') => {
        setHistory(prev => [...prev, { type, content: text }]);
    };

    const currentDir = getDir(currentPath);

    switch (cmd) {
        case 'help':
            addToHistory("Available commands: help, ls, cd, cat, mkdir, touch, rm, echo, clear, neofetch, whoami, date, sudo");
            break;
        case 'clear':
            setHistory([]);
            break;
        case 'ls':
            if (currentDir && currentDir.type === 'dir') {
                const files = Object.keys(currentDir.children).map(f => {
                    const isDir = currentDir.children[f].type === 'dir';
                    return `<span style="color: ${isDir ? 'var(--nord8)' : 'var(--nord4)'}">${f}${isDir ? '/' : ''}</span>`;
                }).join('  ');
                addToHistory(files || '(empty)', 'html');
            } else {
                addToHistory(`ls: cannot access '${currentPath}': No such file or directory`);
            }
            break;
        case 'cd':
            if (!args[0] || args[0] === '~') {
                setPath('~');
            } else if (args[0] === '..') {
                // Simplified parent logic
                const newPath = currentPath.split('/').slice(0, -1).join('/') || '~';
                setPath(newPath);
            } else {
                const targetName = args[0];
                if (currentDir.children[targetName] && currentDir.children[targetName].type === 'dir') {
                    setPath(currentPath === '~' ? `~/${targetName}` : `${currentPath}/${targetName}`);
                } else {
                    addToHistory(`cd: no such file or directory: ${targetName}`);
                }
            }
            break;
        case 'cat':
            if (!args[0]) {
                addToHistory('cat: missing operand');
            } else {
                const fileName = args[0];
                if (currentDir.children[fileName]) {
                    if (currentDir.children[fileName].type === 'file') {
                        addToHistory(currentDir.children[fileName].content);
                    } else {
                        addToHistory(`cat: ${fileName}: Is a directory`);
                    }
                } else {
                    addToHistory(`cat: ${fileName}: No such file`);
                }
            }
            break;
        case 'mkdir':
            if (!args[0]) {
                addToHistory('mkdir: missing operand');
            } else {
                const dirName = args[0];
                if (currentDir.children[dirName]) {
                    addToHistory(`mkdir: cannot create directory '${dirName}': File exists`);
                } else {
                    currentDir.children[dirName] = { type: 'dir', children: {} };
                    addToHistory('', 'output'); // Success (silent)
                }
            }
            break;
        case 'touch':
            if (!args[0]) {
                addToHistory('touch: missing operand');
            } else {
                const fileName = args[0];
                if (!currentDir.children[fileName]) {
                    currentDir.children[fileName] = { type: 'file', content: '' };
                }
                addToHistory('', 'output'); // Success (silent)
            }
            break;
        case 'rm':
            if (!args[0]) {
                addToHistory('rm: missing operand');
            } else {
                const targetName = args[0];
                if (currentDir.children[targetName]) {
                    delete currentDir.children[targetName];
                    addToHistory('', 'output'); // Success (silent)
                } else {
                    addToHistory(`rm: cannot remove '${targetName}': No such file or directory`);
                }
            }
            break;
        case 'echo':
            const text = args.join(' ');
            addToHistory(text);
            break;
        case 'sudo':
            addToHistory('user is not in the sudoers file. This incident will be reported.');
            break;
        case 'neofetch':
            addToHistory(`
        <div style="display: flex; gap: 1rem;">
          <div style="color: var(--nord8)">
            /\\
           /  \\
          /    \\
         /      \\
        /   ,,   \\
       /   |  |   \\
      /_-''    ''-_\\
          </div>
          <div>
            <span style="color: var(--nord8)">akash@archlinux</span><br/>
            -----------------<br/>
            <span style="color: var(--nord8)">OS</span>: Arch Linux x86_64<br/>
            <span style="color: var(--nord8)">Host</span>: Portfolio WebApp<br/>
            <span style="color: var(--nord8)">Kernel</span>: 6.6.7-arch1-1<br/>
            <span style="color: var(--nord8)">Uptime</span>: 10 mins<br/>
            <span style="color: var(--nord8)">Shell</span>: zsh 5.9<br/>
            <span style="color: var(--nord8)">WM</span>: ReactWM<br/>
            <span style="color: var(--nord8)">Theme</span>: Nord<br/>
          </div>
        </div>
      `, 'html');
            break;
        case 'whoami':
            addToHistory("akash");
            break;
        case 'date':
            addToHistory(new Date().toString());
            break;
        default:
            addToHistory(`command not found: ${cmd}`);
    }
};
