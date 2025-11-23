import React, { useState } from 'react';
import BiosScreen from './components/BootSequence/BiosScreen';
import GrubMenu from './components/BootSequence/GrubMenu';
import BootLog from './components/BootSequence/BootLog';
import DesktopEnvironment from './components/Desktop/DesktopEnvironment';
import CustomCursor from './components/Effects/CustomCursor';

function App() {
    const [systemState, setSystemState] = useState('bios'); // bios, grub, boot, desktop
    const [theme, setTheme] = useState('hacker');

    const handleBiosComplete = () => setSystemState('grub');
    const handleGrubBoot = () => setSystemState('boot');
    const handleBootComplete = () => setSystemState('desktop');

    return (
        <div className="app-container" data-theme={theme}>
            <CustomCursor theme={theme} />
            <div className="crt-overlay" style={{ opacity: 'var(--crt-opacity)' }} />
            {systemState === 'bios' && <BiosScreen onComplete={handleBiosComplete} />}
            {systemState === 'grub' && <GrubMenu onBoot={handleGrubBoot} />}
            {systemState === 'boot' && <BootLog onComplete={handleBootComplete} />}

            {systemState === 'desktop' && <DesktopEnvironment currentTheme={theme} setTheme={setTheme} />}
        </div>
    );
}

export default App;
