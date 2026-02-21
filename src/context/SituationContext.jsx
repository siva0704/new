import { createContext, useContext, useState, useEffect } from 'react';

const SituationContext = createContext();

export const SITUATION_MODES = {
    URGENT: 'urgent',
    DAILY: 'daily',
    REVIEW: 'review',
    ARCHIVE: 'archive',
};

export const SituationProvider = ({ children }) => {
    const [mode, setMode] = useState(() => localStorage.getItem('nexus-mode') || SITUATION_MODES.DAILY);
    const [animationSpeed, setAnimationSpeed] = useState(0.5); // Global Speed Control

    useEffect(() => {
        localStorage.setItem('nexus-mode', mode);
        document.body.setAttribute('data-nexus-mode', mode);

        // Update theme color meta tag for mobile browsers based on mode
        let themeColor = '#020408'; // Default void
        if (mode === SITUATION_MODES.URGENT) themeColor = '#ff3355';
        // Add logic for other modes if needed
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);

    }, [mode]);

    return (
        <SituationContext.Provider value={{ mode, setMode, animationSpeed, setAnimationSpeed }}>
            {children}
        </SituationContext.Provider>
    );
};

export const useSituation = () => useContext(SituationContext);
