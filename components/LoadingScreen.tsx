"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Fixed 2.5 second display
        const timer = setTimeout(() => {
            // Animate out with stagger effect
            const tl = gsap.timeline({
                onComplete: () => setIsLoading(false)
            });

            tl.to(".loader-hexagon", {
                scale: 1.5,
                opacity: 0,
                duration: 0.4,
                ease: "power2.in"
            })
                .to(".loader-text", {
                    y: -30,
                    opacity: 0,
                    duration: 0.3,
                    ease: "power2.in"
                }, "-=0.2")
                .to(".loading-screen", {
                    opacity: 0,
                    duration: 0.4,
                    ease: "power2.inOut"
                }, "-=0.1");
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    if (!isLoading) return null;

    return (
        <div className="loading-screen fixed inset-0 z-[9999] bg-gradient-to-br from-black via-ink-black to-neutral-900 flex items-center justify-center overflow-hidden">
            {/* Radial Glow Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_70%)]" />

            {/* Animated Grid */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div className="h-full w-full" style={{
                    backgroundImage: `
                        linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px',
                    animation: 'gridMove 20s linear infinite'
                }} />
            </div>

            {/* Center Content */}
            <div className="relative z-10 flex flex-col items-center">
                {/* Main Hexagonal Animation */}
                <div className="loader-hexagon relative w-40 h-40 mb-8">
                    {/* Outer Spinning Rings */}
                    {[0, 1, 2].map((ring) => (
                        <svg
                            key={ring}
                            className="absolute inset-0 w-full h-full"
                            viewBox="0 0 100 100"
                            style={{
                                animation: `spin-${ring % 2 === 0 ? 'cw' : 'ccw'} ${6 + ring * 2}s linear infinite`,
                                opacity: 0.3 + (ring * 0.2)
                            }}
                        >
                            <defs>
                                <linearGradient id={`ringGrad${ring}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.8 - ring * 0.2} />
                                    <stop offset="50%" stopColor="#F4D03F" stopOpacity="1" />
                                    <stop offset="100%" stopColor="#D4AF37" stopOpacity={0.8 - ring * 0.2} />
                                </linearGradient>
                                <filter id={`glow${ring}`}>
                                    <feGaussianBlur stdDeviation={2 + ring} result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>
                            <polygon
                                points={`50,${10 + ring * 5} ${85 - ring * 5},${30 + ring * 3} ${85 - ring * 5},${70 - ring * 3} 50,${90 - ring * 5} ${15 + ring * 5},${70 - ring * 3} ${15 + ring * 5},${30 + ring * 3}`}
                                fill="none"
                                stroke={`url(#ringGrad${ring})`}
                                strokeWidth={2 - ring * 0.3}
                                filter={`url(#glow${ring})`}
                            />
                        </svg>
                    ))}

                    {/* Center Logo */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                            {/* Pulsing Core */}
                            <div className="absolute inset-0 bg-ink-gold/20 rounded-full blur-xl animate-pulse"
                                style={{ width: '60px', height: '60px', margin: 'auto' }} />

                            {/* Ink Drop with glitch effect */}
                            <svg width="50" height="50" viewBox="0 0 50 50" className="relative z-10">
                                <defs>
                                    <linearGradient id="dropGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#F4D03F" />
                                        <stop offset="100%" stopColor="#D4AF37" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M 25,10 C 18,14 14,22 17,28 C 20,34 30,34 33,28 C 36,22 32,14 25,10 Z"
                                    fill="url(#dropGrad)"
                                    className="animate-bounce-slow"
                                />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Brand Text */}
                <div className="loader-text flex flex-col items-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-ink-gold via-amber-300 to-ink-gold mb-2 tracking-[0.3em] animate-shimmer-text">
                        INK-FLOW
                    </h1>
                    <div className="flex items-center gap-2 mt-4">
                        <div className="flex gap-1">
                            {[0, 1, 2].map((i) => (
                                <div
                                    key={i}
                                    className="w-2 h-2 bg-ink-gold rounded-full"
                                    style={{
                                        animation: `pulse-dot 1.4s ease-in-out infinite`,
                                        animationDelay: `${i * 0.2}s`
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Orbiting Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(12)].map((_, i) => {
                    const angle = (i * 30) * (Math.PI / 180);
                    const radius = 200 + (i % 3) * 50;
                    return (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-ink-gold rounded-full"
                            style={{
                                left: '50%',
                                top: '50%',
                                animation: `orbit ${8 + (i % 3) * 2}s linear infinite`,
                                animationDelay: `${i * 0.3}s`,
                                opacity: 0.4 + (i % 3) * 0.2,
                                '--angle': `${angle}rad`,
                                '--radius': `${radius}px`,
                            } as any}
                        />
                    );
                })}
            </div>

            <style jsx>{`
                @keyframes spin-cw {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                
                @keyframes spin-ccw {
                    from { transform: rotate(360deg); }
                    to { transform: rotate(0deg); }
                }
                
                @keyframes shimmer-text {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                
                @keyframes pulse-dot {
                    0%, 100% { opacity: 0.3; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.3); }
                }
                
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0) scale(1); }
                    50% { transform: translateY(-5px) scale(1.05); }
                }
                
                @keyframes orbit {
                    from {
                        transform: translate(-50%, -50%) rotate(0deg) translateX(var(--radius)) rotate(0deg);
                    }
                    to {
                        transform: translate(-50%, -50%) rotate(360deg) translateX(var(--radius)) rotate(-360deg);
                    }
                }
                
                @keyframes gridMove {
                    0% { transform: translate(0, 0); }
                    100% { transform: translate(50px, 50px); }
                }
                
                .animate-shimmer-text {
                    background-size: 200% 200%;
                    animation: shimmer-text 3s ease-in-out infinite;
                }
                
                .animate-bounce-slow {
                    animation: bounce-slow 2s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
}
