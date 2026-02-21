import clsx from 'clsx';
import { useEffect, useState } from 'react';

const CyberNebula = () => {
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setOffset({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden bg-bg-void -z-10">
            {/* Deep Space Base */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0a0a20_0%,#000000_100%)]" />

            {/* Nebula Clouds - CSS Animated */}
            <div
                className="absolute inset-0 opacity-30 mix-blend-screen animate-pulse-slow"
                style={{
                    backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(0, 212, 255, 0.2), transparent 60%)',
                    transform: `translate(${offset.x * -1}px, ${offset.y * -1}px)`
                }}
            />
            <div
                className="absolute inset-0 opacity-20 mix-blend-screen animate-pulse-slow"
                style={{
                    backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255, 51, 85, 0.15), transparent 50%)',
                    animationDelay: '2s',
                    transform: `translate(${offset.x}px, ${offset.y}px)`
                }}
            />

            {/* Stars */}
            <div className="stars-small absolute inset-0 animate-twinkle" />

            {/* Digital Rain / Code Stream Hint */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[linear-gradient(rgba(0,255,204,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
        </div>
    );
};

export default CyberNebula;
