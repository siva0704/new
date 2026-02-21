import { createContext, useContext, useState, useCallback } from 'react';

const BlackHoleContext = createContext();

export const useBlackHole = () => useContext(BlackHoleContext);

export const BH_PHASES = {
    FORMATION: 'FORMATION',
    IDLE: 'IDLE',
    ATTRACTING: 'ATTRACTING',
    HAWKING: 'HAWKING',
};

export const BH_CONSTANTS = {
    FORMATION_DURATION: 2500, // Initial birth of the black hole
    ATTRACTION_DURATION: 3500, // Duration of the suck-in animation (ms)
    HAWKING_DURATION: 1300,   // Duration of the flash (ms)
};

export const BlackHoleProvider = ({ children }) => {
    const [trashItems, setTrashItems] = useState([]);
    const [phase, setPhase] = useState(BH_PHASES.FORMATION);

    // Initial formation transition
    useState(() => {
        setTimeout(() => {
            setPhase(BH_PHASES.IDLE);
        }, BH_CONSTANTS.FORMATION_DURATION);
    });

    const consume = useCallback((id, startRect) => {
        // Create a new trash item
        const debris = {
            id: id + Date.now(),
            fileId: id,
            x: startRect ? startRect.left + startRect.width / 2 : window.innerWidth / 2,
            y: startRect ? startRect.top + startRect.height / 2 : window.innerHeight / 2,
            createdAt: Date.now()
        };

        setTrashItems(prev => [...prev, debris]);
        setPhase(BH_PHASES.ATTRACTING);

        // Schedule state transitions matching the animation duration
        // 1. Spaghettification & Consumption -> Hawking Flash
        setTimeout(() => {
            setTrashItems(prev => prev.filter(item => item.id !== debris.id));
            setPhase(BH_PHASES.HAWKING);

            // 2. Hawking Flash -> Idle
            setTimeout(() => {
                // Only return to IDLE if we are still in HAWKING (race condition safety)
                setPhase(current => current === BH_PHASES.HAWKING ? BH_PHASES.IDLE : current);
            }, BH_CONSTANTS.HAWKING_DURATION);

        }, BH_CONSTANTS.ATTRACTION_DURATION);
    }, []);

    return (
        <BlackHoleContext.Provider value={{ trashItems, consume, phase }}>
            {children}
        </BlackHoleContext.Provider>
    );
};
