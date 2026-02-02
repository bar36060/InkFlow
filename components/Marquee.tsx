"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Marquee() {
    const sliderRef = useRef<HTMLDivElement>(null);
    const firstTextRef = useRef<HTMLDivElement>(null);
    const secondTextRef = useRef<HTMLDivElement>(null);

    let xPercent = 0;
    let direction = -1; // Move left

    useEffect(() => {
        // Basic infinite scroll animation loop
        const animate = () => {
            if (xPercent <= -100) {
                xPercent = 0;
            }
            if (xPercent > 0) {
                xPercent = -100;
            }

            gsap.set(firstTextRef.current, { xPercent: xPercent });
            gsap.set(secondTextRef.current, { xPercent: xPercent });

            xPercent += 0.05 * direction;
            requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
    }, []);

    return (
        <div className="relative flex overflow-hidden py-8 bg-ink-gold text-ink-black border-y border-neutral-800 z-30 rotate-2 scale-110 my-10">
            <div ref={sliderRef} className="relative whitespace-nowrap flex">
                <p ref={firstTextRef} className="text-6xl font-black uppercase tracking-tighter px-4">
                    Efficiency • Art • Flow • Automation • Security •
                </p>
                <p ref={secondTextRef} className="absolute left-full top-0 text-6xl font-black uppercase tracking-tighter px-4">
                    Efficiency • Art • Flow • Automation • Security •
                </p>
            </div>
        </div>
    );
}
