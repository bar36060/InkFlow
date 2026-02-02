"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import HeroParticles from "./HeroParticles";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Text Reveal (Staggered upwards)
            const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1.2 } });

            tl.from(".hero-line", {
                y: 100,
                opacity: 0,
                stagger: 0.15,
                delay: 0.2, // Faster start
                skewY: 5,
            });

            // CTA Pop
            tl.from(".hero-cta", {
                scale: 0.8,
                opacity: 0,
                duration: 0.8,
                ease: "back.out(1.7)",
            }, "-=0.5");

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Particles Background */}
            <HeroParticles />

            {/* Dark Gradient Overlay for readability */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-ink-black/80 pointer-events-none" />

            <div ref={textRef} className="relative z-10 text-center px-4 max-w-5xl">
                <h1 className="text-5xl md:text-8xl font-black mb-6 leading-tight flex flex-col items-center">
                    <span className="hero-line block overflow-hidden">הדיו שלך.</span>
                    <span className="hero-line block text-ink-gold overflow-hidden">הסיסטם שלנו.</span>
                </h1>

                <p className="hero-line text-xl md:text-2xl text-ink-silver/80 max-w-2xl mx-auto mb-10 text-balance font-light">
                    מערכת ניהול עסקית מבוססת AI שנבנתה במיוחד לאמני קעקועים.
                    <br className="hidden md:block" />
                    מפסיקים לרדוף אחרי לקוחות, מתחילים ליצור.
                </p>

                <div className="hero-cta flex flex-col sm:flex-row justify-center gap-6 items-center">
                    {/* Primary Hexagonal Button */}
                    <button className="group relative px-10 py-5 font-bold text-lg transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0" style={{
                            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                            background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)'
                        }} />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                            background: 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)'
                        }} />
                        <span className="relative z-10 text-ink-black">קביעת דמו</span>
                    </button>

                    {/* Secondary Hexagonal Button */}
                    <button className="group relative px-10 py-5 font-medium text-lg transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0 border-2 border-ink-silver/30 group-hover:border-ink-gold transition-colors duration-300" style={{
                            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
                        }} />
                        <div className="absolute inset-0backdrop-blur-sm" style={{
                            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
                        }} />
                        <span className="relative z-10 text-ink-silver group-hover:text-ink-gold transition-colors duration-300">הצטרפות לרשימת המתנה</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
