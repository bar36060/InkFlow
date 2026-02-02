"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const trailRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const isHoveringRef = useRef(false);

    // Store actual mouse position
    const mousePos = useRef({ x: -100, y: -100 });
    // Store trail position for smooth follow
    const trailPos = useRef({ x: -100, y: -100 });

    useEffect(() => {
        let rafId: number;

        const updateMousePosition = (e: MouseEvent) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const shouldHover = !!(
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a')
            );

            if (shouldHover !== isHoveringRef.current) {
                isHoveringRef.current = shouldHover;

                // Update cursor SVG immediately
                if (cursorRef.current) {
                    const svg = cursorRef.current.querySelector('svg');
                    const polygon = cursorRef.current.querySelector('polygon');
                    const circle = cursorRef.current.querySelector('circle');

                    if (svg && polygon) {
                        cursorRef.current.style.transform = `translate(-50%, -50%) scale(${shouldHover ? 1.5 : 1})`;
                        polygon.setAttribute('stroke-width', shouldHover ? '2.5' : '2');
                        polygon.setAttribute('opacity', shouldHover ? '1' : '0.8');

                        if (circle) {
                            circle.style.display = shouldHover ? 'block' : 'none';
                        }
                    }
                }

                // Update glow opacity
                if (glowRef.current) {
                    glowRef.current.style.opacity = shouldHover ? '0.6' : '0.2';
                }
            }
        };

        // Smooth animation loop
        const animate = () => {
            const { x, y } = mousePos.current;

            // Main cursor - instant follow
            if (cursorRef.current) {
                cursorRef.current.style.left = `${x}px`;
                cursorRef.current.style.top = `${y}px`;
            }

            // Glow - instant follow
            if (glowRef.current) {
                glowRef.current.style.left = `${x}px`;
                glowRef.current.style.top = `${y}px`;
            }

            // Trail - smooth lerp follow (faster)
            const trail = trailPos.current;
            const lerpFactor = 0.4; // Higher = faster follow (increased from 0.15)
            trail.x += (x - trail.x) * lerpFactor;
            trail.y += (y - trail.y) * lerpFactor;

            if (trailRef.current) {
                trailRef.current.style.left = `${trail.x}px`;
                trailRef.current.style.top = `${trail.y}px`;
            }

            rafId = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);
        animate();

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <>
            {/* Main Hexagonal Cursor - Desktop Only */}
            <div
                ref={cursorRef}
                className="hidden md:block fixed pointer-events-none z-[10000] mix-blend-difference"
                style={{
                    left: '-100px',
                    top: '-100px',
                    transform: 'translate(-50%, -50%)',
                    transition: 'transform 0.2s ease-out', // Only transition transform for hover
                }}
            >
                <svg width="24" height="24" viewBox="0 0 24 24">
                    <defs>
                        <linearGradient id="cursorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#D4AF37" />
                            <stop offset="100%" stopColor="#F4D03F" />
                        </linearGradient>
                    </defs>
                    <polygon
                        points="12,2 20,7 20,17 12,22 4,17 4,7"
                        fill="none"
                        stroke="url(#cursorGrad)"
                        strokeWidth="2"
                        opacity="0.8"
                        style={{ transition: 'stroke-width 0.2s, opacity 0.2s' }}
                    />
                    <circle
                        cx="12"
                        cy="12"
                        r="3"
                        fill="url(#cursorGrad)"
                        opacity="0.6"
                        style={{ display: 'none', transition: 'opacity 0.2s' }}
                    />
                </svg>
            </div>

            {/* Trail Cursor - Smooth Follow - Desktop Only */}
            <div
                ref={trailRef}
                className="hidden md:block fixed pointer-events-none z-[9999]"
                style={{
                    left: '-100px',
                    top: '-100px',
                    transform: 'translate(-50%, -50%)',
                }}
            >
                <svg width="40" height="40" viewBox="0 0 40 40" className="opacity-30">
                    <polygon
                        points="20,4 32,11 32,29 20,36 8,29 8,11"
                        fill="none"
                        stroke="#D4AF37"
                        strokeWidth="1"
                        opacity="0.4"
                    />
                </svg>
            </div>

            {/* Outer Glow Ring - Desktop Only */}
            <div
                ref={glowRef}
                className="hidden md:block fixed pointer-events-none z-[9998]"
                style={{
                    left: '-100px',
                    top: '-100px',
                    transform: 'translate(-50%, -50%)',
                    opacity: 0.2,
                    transition: 'opacity 0.3s ease-out', // Only transition opacity for hover
                }}
            >
                <div
                    className="w-16 h-16 rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(212,175,55,0.3) 0%, transparent 70%)',
                    }}
                />
            </div>

            {/* Hide default cursor - desktop only */}
            <style jsx global>{`
                @media (min-width: 768px) {
                    * {
                        cursor: none !important;
                    }
                }
            `}</style>
        </>
    );
}
