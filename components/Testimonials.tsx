"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const REVIEWS = [
    { name: "יוני כהן", studio: "TLV Ink", text: "מהרגע שהתקנתי את המערכת, כמות ה-No Shows ירדה ל-0. זה פשוט עובד." },
    { name: "דניאל", studio: "Blackout", text: "הלם. הרובוט סוגר לי תורים בזמן שאני מקעקע. זה כאילו שכרתי מנהלת משרד." },
    { name: "שרה לוי", studio: "Artline", text: "הלקוחות עפים על זה. הכל מסודר, מקצועי, והכי חשוב - המקדמה נכנסת לבד." },
    { name: "רועי", studio: "Iron & Skin", text: "לא מאמין ששרפתי כל כך הרבה זמן על וואטסאפ לפני זה. חובה לכל מקעקע." },
    { name: "מאיה", studio: "Fineline", text: "האינטייק האוטומטי חוסך לי שעות של בירורים. אני מקבלת רק לקוחות רציניים." },
];

export default function Testimonials() {
    const sectionRef = useRef<HTMLElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);
    const [currentSlide, setCurrentSlide] = useState(0);

    const scrollToSlide = (index: number) => {
        if (!sliderRef.current || !sectionRef.current) return;
        const cardWidth = sectionRef.current.clientWidth * 0.815;
        const gap = 24;
        // In RTL, moving right (positive X) shows previous cards, moving left (negative X) shows next cards
        const targetX = (cardWidth + gap) * index;
        gsap.to(sliderRef.current, { x: targetX, duration: 0.8, ease: "power2.out" });
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        // In RTL, "next" visually means going LEFT (higher index)
        const next = (currentSlide + 1) % REVIEWS.length;
        scrollToSlide(next);
    };

    const prevSlide = () => {
        // In RTL, "previous" visually means going RIGHT (lower index)
        const prev = (currentSlide - 1 + REVIEWS.length) % REVIEWS.length;
        scrollToSlide(prev);
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Calculate exact horizontal scroll distance
            const getScrollDistance = () => {
                if (!sliderRef.current || !sectionRef.current) return 0;
                const totalWidth = sliderRef.current.scrollWidth;
                const viewWidth = sectionRef.current.clientWidth;
                return totalWidth - viewWidth + 300; // Extra buffer for last card
            };

            // Create timeline with VERY long pin duration
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    pin: true,
                    scrub: 1,
                    start: "top top",
                    // MASSIVE pin duration - stays pinned for a very long time
                    end: () => `+=${getScrollDistance() * 4 + window.innerHeight * 3}`,
                    invalidateOnRefresh: true,
                }
            });

            // Phase 1: Horizontal scroll (takes 80% of the timeline)
            tl.to(sliderRef.current, {
                x: () => getScrollDistance(),
                ease: "none",
                duration: 20 // Very long relative duration
            })
                // Phase 2: Hold at end (20% of timeline) - plenty of time to see last card
                .to({}, { duration: 5 });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="h-screen bg-ink-charcoal overflow-hidden flex flex-col justify-center relative">
            <div className="container mx-auto px-6 mb-12 relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-2">אמנים <span className="text-ink-gold">מדברים</span></h2>
                <p className="text-xl text-neutral-400">הקהילה שלנו גדלה.</p>
            </div>

            <div ref={sliderRef} className="flex gap-8 px-6 w-max items-center">
                {REVIEWS.map((review, i) => (
                    <div
                        key={i}
                        className="w-[85vw] md:w-[600px] h-[350px] bg-neutral-900/50 backdrop-blur-md border border-neutral-800 p-8 md:p-10 rounded-3xl flex flex-col justify-between hover:border-ink-gold/30 transition-colors"
                    >
                        <div>
                            <div className="flex gap-1 mb-6">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} className="fill-ink-gold text-ink-gold" />)}
                            </div>
                            <p className="text-2xl md:text-3xl font-light leading-relaxed text-neutral-200">"{review.text}"</p>
                        </div>

                        <div className="flex items-center gap-4 mt-6">
                            <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center font-bold text-ink-gold border border-neutral-700">
                                {review.name[0]}
                            </div>
                            <div>
                                <div className="font-bold text-white">{review.name}</div>
                                <div className="text-sm text-neutral-500">{review.studio}</div>
                            </div>
                        </div>
                    </div>
                ))}

                {/* End Card */}
                <div className="w-[400px] h-[350px] flex items-center justify-center">
                    <h3 className="text-4xl font-bold text-neutral-700">תורך.</h3>
                </div>
            </div>

            {/* Carousel Navigation - Tattoo Aesthetic */}
            <div className="container mx-auto px-6 mt-12">
                <div className="flex items-center justify-center gap-8">
                    {/* Previous Button - Right Arrow (RTL) */}
                    <button
                        onClick={prevSlide}
                        className="group relative"
                        aria-label="Previous testimonial"
                    >
                        <div className="relative w-16 h-16 flex items-center justify-center">
                            {/* Hexagonal border */}
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                                <defs>
                                    <linearGradient id="hexGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#171717" />
                                        <stop offset="100%" stopColor="#262626" />
                                    </linearGradient>
                                </defs>
                                <polygon
                                    points="50,5 90,28 90,72 50,95 10,72 10,28"
                                    fill="url(#hexGrad1)"
                                    stroke="#404040"
                                    strokeWidth="2"
                                    className="group-hover:stroke-[#D4AF37] transition-all duration-300"
                                />
                            </svg>
                            {/* Icon */}
                            <ChevronRight
                                className="relative z-10 text-neutral-500 group-hover:text-ink-gold group-hover:translate-x-1 transition-all duration-300"
                                size={32}
                                strokeWidth={3}
                            />
                        </div>
                    </button>

                    {/* Dots - Minimalist with glow */}
                    <div className="flex gap-3">
                        {REVIEWS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => scrollToSlide(i)}
                                className="group relative"
                                aria-label={`Go to testimonial ${i + 1}`}
                            >
                                {i === currentSlide && (
                                    <div className="absolute inset-0 bg-ink-gold/20 blur-md rounded-full" />
                                )}
                                <div className={`relative h-3 rounded-full transition-all duration-300 ${i === currentSlide
                                    ? "w-12 bg-gradient-to-r from-ink-gold via-amber-400 to-ink-gold"
                                    : "w-3 bg-neutral-700 group-hover:bg-neutral-600 group-hover:w-4"
                                    }`} />
                            </button>
                        ))}
                    </div>

                    {/* Next Button - Left Arrow (RTL) */}
                    <button
                        onClick={nextSlide}
                        className="group relative"
                        aria-label="Next testimonial"
                    >
                        <div className="relative w-16 h-16 flex items-center justify-center">
                            {/* Hexagonal border */}
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                                <defs>
                                    <linearGradient id="hexGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#171717" />
                                        <stop offset="100%" stopColor="#262626" />
                                    </linearGradient>
                                </defs>
                                <polygon
                                    points="50,5 90,28 90,72 50,95 10,72 10,28"
                                    fill="url(#hexGrad2)"
                                    stroke="#404040"
                                    strokeWidth="2"
                                    className="group-hover:stroke-[#D4AF37] transition-all duration-300"
                                />
                            </svg>
                            {/* Icon */}
                            <ChevronLeft
                                className="relative z-10 text-neutral-500 group-hover:text-ink-gold group-hover:-translate-x-1 transition-all duration-300"
                                size={32}
                                strokeWidth={3}
                            />
                        </div>
                    </button>
                </div>
            </div>
        </section>
    );
}
