"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import HexBurgerIcon from "./HexBurgerIcon";
import Menu from "./Menu";

export default function Header() {
    const headerRef = useRef<HTMLElement>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        gsap.fromTo(
            headerRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
        );
    }, []);

    return (
        <>
            <header
                ref={headerRef}
                className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between pointer-events-none"
            >
                {/* Logo */}
                <div className="pointer-events-auto font-brand font-bold text-2xl tracking-tight text-white uppercase mix-blend-difference">
                    Ink-Flow
                </div>

                <div className="flex items-center gap-4 pointer-events-auto">
                    {/* CTA Button - Hexagonal */}
                    <button className="group relative px-7 py-3.5 font-bold text-sm transition-all duration-300 overflow-hidden hover:scale-105">
                        <div className="absolute inset-0" style={{
                            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                            background: 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)',
                            boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)'
                        }} />
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                            background: '#ffffff'
                        }} />
                        <span className="relative z-10 text-ink-black">קביעת דמו</span>
                    </button>

                    {/* Hexagonal Hamburger Button */}
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="relative group bg-gradient-to-br from-neutral-900 to-neutral-800 backdrop-blur-md border border-neutral-700 text-ink-gold w-14 h-14 flex items-center justify-center rounded-xl hover:border-ink-gold/50 transition-all duration-300 overflow-hidden"
                    >
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-ink-gold/0 via-ink-gold/10 to-ink-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        <HexBurgerIcon className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
                    </button>
                </div>
            </header>

            <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </>
    );
}
