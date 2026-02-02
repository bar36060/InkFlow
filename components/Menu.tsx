"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { X, Facebook, Instagram, Twitter } from "lucide-react";

interface MenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const MENU_ITEMS = [
    { label: "הבעיה", href: "#problem" },
    { label: "הפתרון", href: "#transformation" },
    { label: "סימולציה", href: "#simulation" },
    { label: "מחיר", href: "#pricing" },
];

export default function Menu({ isOpen, onClose }: MenuProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (isOpen) {
                // Animate In
                gsap.to(containerRef.current, {
                    y: 0,
                    duration: 0.8,
                    ease: "power4.inOut",
                });
                gsap.fromTo(".menu-link",
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.4 }
                );
            } else {
                // Animate Out
                gsap.to(containerRef.current, {
                    y: "-100%",
                    duration: 0.8,
                    ease: "power4.inOut",
                });
            }
        }, containerRef);

        return () => ctx.revert();
    }, [isOpen]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[100] bg-ink-black text-white flex flex-col justify-center items-center translate-y-[-100%]"
        >
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-8 left-8 p-2 hover:bg-neutral-800 rounded-full transition-colors group"
            >
                <X size={32} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Links */}
            <nav ref={linksRef} className="flex flex-col gap-6 text-center">
                {MENU_ITEMS.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className="menu-link text-5xl md:text-7xl font-black hover:text-ink-gold transition-colors tracking-tighter"
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>

            {/* Footer Info in Menu */}
            <div className="absolute bottom-10 flex gap-6 menu-link opacity-0">
                <a href="#" className="hover:text-ink-gold transition-colors"><Instagram /></a>
                <a href="#" className="hover:text-ink-gold transition-colors"><Facebook /></a>
                <a href="#" className="hover:text-ink-gold transition-colors"><Twitter /></a>
            </div>

            <div className="absolute bottom-10 right-10 text-xs text-neutral-500 font-mono menu-link opacity-0">
                INK-FLOW SYSTEM V1.0
            </div>
        </div>
    );
}
