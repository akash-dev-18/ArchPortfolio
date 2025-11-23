import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const BiosScreen = ({ onComplete }) => {
    const [lines, setLines] = useState([]);

    useEffect(() => {
        const bootLines = [
            "PhoenixBIOS 4.0 Release 6.1",
            "Copyright 1985-2024 Phoenix Technologies Ltd.",
            "All Rights Reserved",
            "",
            "CPU = AMD Ryzen 9 5950X 16-Core Processor",
            "64000K System RAM Passed",
            "1024K Cache SRAM Passed",
            "System BIOS shadowed",
            "Video BIOS shadowed",
            "",
            "Press <F2> to enter SETUP",
        ];

        let delay = 0;
        bootLines.forEach((line, index) => {
            delay += 100; // Fast scroll
            setTimeout(() => {
                setLines(prev => [...prev, line]);
                if (index === bootLines.length - 1) {
                    setTimeout(onComplete, 2500); // Increased wait time to admire the logo
                }
            }, delay);
        });
    }, [onComplete]);

    return (
        <div style={{
            backgroundColor: '#000',
            color: '#fff',
            fontFamily: "'Courier New', monospace",
            height: '100vh',
            padding: '2rem',
            fontSize: '1.2rem',
            cursor: 'none',
            position: 'relative'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Award Modular BIOS v6.00PG</span>
                <span>Energy Star Ally</span>
            </div>
            <br />

            <div style={{ display: 'flex', gap: '4rem', alignItems: 'flex-start' }}>
                <pre style={{ color: 'var(--nord8)', fontWeight: 'bold', lineHeight: '1.2' }}>
                    {`
      /\\
     /  \\
    /    \\
   /      \\
  /   ,,   \\
 /   |  |   \\
/_-''    ''-_\\
`}
                </pre>
                <div>
                    {lines.map((line, i) => (
                        <div key={i}>{line}</div>
                    ))}
                </div>
            </div>

            <div style={{ position: 'absolute', bottom: '2rem', left: '2rem' }}>
                07/24/2024-For-OS-Portfolio-00
            </div>
        </div>
    );
};

export default BiosScreen;
