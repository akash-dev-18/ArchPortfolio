import React, { useEffect, useState, useRef } from 'react';

const BootLog = ({ onComplete }) => {
    const [logs, setLogs] = useState([]);
    const bottomRef = useRef(null);

    useEffect(() => {
        const bootMessages = [
            // "[  OK  ] Started Show Plymouth Boot Screen.",
            // "[  OK  ] Reached target Paths.",
            // "[  OK  ] Reached target Basic System.",
            // "[  OK  ] Found device /dev/disk/by-uuid/8472-D821.",
            // "[  OK  ] Started File System Check on /dev/disk/by-uuid/8472-D821.",
            // "[  OK  ] Mounted /boot/efi.",
            // "[  OK  ] Reached target Local File Systems.",
            // "[  OK  ] Started Create Volatile Files and Directories.",
            // "[  OK  ] Started Network Time Synchronization.",
            // "[  OK  ] Reached target System Time Synchronized.",
            // "[  OK  ] Started Network Name Resolution.",
            // "[  OK  ] Reached target Network.",
            // "[  OK  ] Reached target Host and Network Name Lookups.",
            // "[  OK  ] Started Accounts Service.",
            // "[  OK  ] Started Disk Manager.",
            // "[  OK  ] Started Power Profiles daemon.",
            // "[  OK  ] Started User Manager for UID 1000.",
            // "[  OK  ] Started Session 1 of user akash.",
            // "[  OK  ] Reached target Graphical Interface.",
            // "Welcome to Arch Linux!",
            " /\\",
            "/  \\",
            "/    \\",
            "/      \\",
            "/   ,,   \\",
            "/   |  |   \\",
            "/_-''    ''-_\\"
        ];

        let delay = 0;
        bootMessages.forEach((msg, index) => {
            delay += Math.random() * 100 + 50;
            setTimeout(() => {
                setLogs(prev => [...prev, msg]);
                if (index === bootMessages.length - 1) {
                    setTimeout(onComplete, 800);
                }
            }, delay);
        });
    }, [onComplete]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);

    return (
        <div style={{
            backgroundColor: '#000',
            color: '#fff',
            fontFamily: "'Fira Code', monospace",
            height: '100vh',
            padding: '1rem',
            fontSize: '1rem',
            overflowY: 'auto'
        }}>
            {logs.map((log, i) => (
                <div key={i}>
                    <span style={{ color: log.includes("OK") ? '#a3be8c' : '#fff' }}>
                        {log.split(']')[0] + (log.includes("]") ? "]" : "")}
                    </span>
                    <span>{log.includes("]") ? log.split(']')[1] : log}</span>
                </div>
            ))}
            <div ref={bottomRef} />
        </div>
    );
};

export default BootLog;
