"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, X, AlertCircle } from "lucide-react";

export default function Problem() {
    const sectionRef = useRef<HTMLElement>(null);
    const vortexRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Rotate the whole vortex on scroll
            gsap.to(".vortex-container", {
                rotation: 360,
                scale: 0.5,
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=150%",
                    scrub: 1,
                    pin: true,
                },
            });

            // Floating random movement for bubbles
            gsap.utils.toArray(".message-bubble").forEach((bubble: any, i) => {
                gsap.to(bubble, {
                    y: "random(-20, 20)",
                    x: "random(-20, 20)",
                    rotation: "random(-10, 10)",
                    duration: "random(2, 4)",
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="problem"
            ref={sectionRef}
            className="h-screen flex flex-col items-center justify-center relative overflow-hidden bg-ink-black"
        >
            <div className="absolute top-20 text-center z-10 px-4">
                <h2 className="text-4xl md:text-6xl font-bold mb-4 text-ink-silver">ה-DM שלך הוא <span className="text-neutral-500">חור שחור</span>.</h2>
                <p className="text-xl text-ink-silver/60">לידים הולכים לאיבוד. הודעות נשכחות. כסף נעלם.</p>
            </div>

            <div
                ref={vortexRef}
                className="vortex-container w-[90vw] h-[90vw] md:w-[800px] md:h-[800px] relative flex items-center justify-center mt-10 md:mt-20"
            >
                {/* Decorative Void Circle */}
                <div className="absolute inset-0 border border-neutral-800 rounded-full opacity-20 scale-50" />
                <div className="absolute inset-0 border border-neutral-800 rounded-full opacity-10" />

                {/* Floating Messages - Randomly placed */}
                {/* Message 1 */}
                <div className="message-bubble absolute top-1/4 left-1/4 bg-neutral-900 border border-neutral-800 p-4 rounded-xl max-w-[200px] shadow-2xl opacity-60">
                    <div className="flex gap-2 items-center text-xs text-red-500 mb-1"><AlertCircle size={12} /> <span>לפני 3 ימים</span></div>
                    <p className="text-sm text-neutral-400">היי, אפשר הצעת מחיר לקעקוע שרוול?</p>
                </div>

                {/* Message 2 */}
                <div className="message-bubble absolute bottom-1/3 right-1/4 bg-neutral-900 border border-neutral-800 p-4 rounded-xl max-w-[200px] shadow-2xl opacity-40 blur-[1px]">
                    <div className="flex gap-2 items-center text-xs text-neutral-500 mb-1"><MessageCircle size={12} /> <span>לפני 5 שעות</span></div>
                    <p className="text-sm text-neutral-400">איך משלמים מקדמה?</p>
                </div>

                {/* Message 3 */}
                <div className="message-bubble absolute top-1/2 right-10 bg-neutral-900 border border-neutral-800 p-3 rounded-xl max-w-[180px] shadow-2xl opacity-80 -rotate-12">
                    <div className="flex gap-2 items-center text-xs text-neutral-500 mb-1"><X size={12} /> <span>Missed Call</span></div>
                    <p className="text-sm text-neutral-400 font-mono">054-XXX-XXXX</p>
                </div>

                {/* Message 4 */}
                <div className="message-bubble absolute bottom-20 left-1/2 bg-neutral-900 border border-neutral-800 p-4 rounded-xl max-w-[220px] shadow-2xl opacity-50 blur-[2px]">
                    <p className="text-sm text-neutral-500">אחי אתה פנוי מחר?</p>
                </div>
            </div>
        </section>
    );
}
