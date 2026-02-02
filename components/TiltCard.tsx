"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
}

export default function TiltCard({ children, className = "" }: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [bounds, setBounds] = useState<DOMRect | null>(null);

    const handleMouseEnter = (e: React.MouseEvent) => {
        if (cardRef.current) {
            setBounds(cardRef.current.getBoundingClientRect());
            gsap.to(cardRef.current, { scale: 1.05, duration: 0.3 });
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current || !bounds) return;

        const x = e.clientX - bounds.left;
        const y = e.clientY - bounds.top;

        const centerX = bounds.width / 2;
        const centerY = bounds.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 10;

        gsap.to(cardRef.current, {
            rotationX: rotateX,
            rotationY: rotateY,
            duration: 0.1,
            ease: "none",
            transformPerspective: 1000,
            transformOrigin: "center center"
        });
    };

    const handleMouseLeave = () => {
        gsap.to(cardRef.current, {
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.5,
            ease: "elastic.out(1, 0.5)",
        });
    };

    return (
        <div
            ref={cardRef}
            className={`cursor-pointer will-change-transform ${className}`}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: "preserve-3d" }}
        >
            {children}
            {/* Gloss Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 hover:opacity-100 transition-opacity pointer-events-none rounded-2xl mix-blend-overlay" />
        </div>
    );
}
