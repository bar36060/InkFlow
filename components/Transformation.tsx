"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Calendar, CreditCard, Shield, ArrowLeft, X } from "lucide-react";
import clsx from "clsx";

const FEATURES = [
    {
        id: 'intake',
        icon: CheckCircle2,
        title: 'אינטייק חכם',
        short: 'שאלון סינון שחוסך לך 90% מהשיחות המיותרות.',
        desc: 'המערכת מבצעת סינון ראשוני חכם לכל ליד שנכנס. היא בודקת רצינות, תקציב, ורעיון, ורק אז מעבירה אליך את הלקוחות ששווים את הזמן שלך.',
        bullets: [
            'שאלונים מותאמים אישית לכל סגנון.',
            'סינון אוטומטי של לקוחות לא רלוונטיים.',
            'חיסכון של שעות עבודה על הודעות סרק.'
        ]
    },
    {
        id: 'booking',
        icon: Calendar,
        title: 'ניהול יומן',
        short: 'מערכת שמשבצת תורים לפי האילוצים שלך.',
        desc: 'היומן שלך מתמלא לבד. המערכת יודעת מתי אתה עובד, כמה זמן לוקח כל סשן, ואיפה להכניס הפסקות. היא מונעת כפילויות וממלאת חורים.',
        bullets: [
            'סנכרון מלא ל-Google Calendar.',
            'תזכורות אוטומטיות למניעת הברזות.',
            'ניהול רשימת המתנה חכם.'
        ]
    },
    {
        id: 'deposit',
        icon: CreditCard,
        title: 'גביית מקדמה',
        short: 'התור ננעץ רק כשהכסף נכנס. אוטומטית.',
        desc: 'אין יותר "שמור לי אני מעביר בערב". המערכת שולחת לינק לתשלום, ורק אחרי האישור התור ננעל ביומן. הכסף אצלך בחשבון לפני שהמחט נוגעת בעור.',
        bullets: [
            'סליקה מאובטחת ב-Click/Bit/Apple Pay.',
            'חשבוניות ירוקות אוטומטיות.',
            'מדיניות ביטולים אכיפה.'
        ]
    },
    {
        id: 'aftercare',
        icon: Shield,
        title: 'החלמה בטוחה',
        short: 'ליווי הלקוח גם ביום שאחרי, באופן אוטומטי.',
        desc: 'הלקוח יצא מהסטודיו? המערכת ממשיכה לעבוד. היא שולחת הנחיות החלמה, בודקת לשלומו אחרי שבוע, ומבקשת ביקורת ותמונה כשהקעקוע החלים.',
        bullets: [
            'הודעות מעקב מתוזמנות (יום 1, יום 7, חודש).',
            'איסוף ביקורות לגוגל.',
            'שימור לקוחות לקעקוע הבא.'
        ]
    }
];

export default function Transformation() {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const ghostRef = useRef<HTMLDivElement>(null);

    // State for desktop hover behavior
    const [activeIdx, setActiveIdx] = useState<number | null>(null);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // State for mobile flip behavior
    const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

    // Desktop intro animation
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            gsap.fromTo(".feature-card-static",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 85%",
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    // Desktop hover handlers
    const handleMouseEnter = (index: number) => {
        if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
        const isSwitching = activeIdx !== null && activeIdx !== index;

        setActiveIdx(index);

        if (!isPanelOpen) {
            setIsPanelOpen(true);
            const ghost = ghostRef.current;
            const panel = panelRef.current;
            const targetCard = document.getElementById(`feature-card-${index}`);
            if (!ghost || !panel || !targetCard) return;

            const cardRect = targetCard.getBoundingClientRect();
            const sectionRect = sectionRef.current!.getBoundingClientRect();
            const relativeTop = cardRect.top - sectionRect.top;
            const relativeLeft = cardRect.left - sectionRect.left;

            gsap.set(ghost, {
                display: "block",
                position: "absolute",
                top: relativeTop,
                left: relativeLeft,
                width: cardRect.width,
                height: cardRect.height,
                border: "1px solid rgba(212, 175, 55, 0.5)",
                borderRadius: "1rem",
                backgroundColor: "rgba(38, 38, 38, 0.8)",
                opacity: 1,
                zIndex: 5
            });

            const targetWidth = panel.offsetWidth;
            const targetHeight = 400;

            gsap.to(ghost, {
                top: panelRef.current!.offsetTop,
                left: 0,
                width: targetWidth,
                height: targetHeight,
                opacity: 0,
                duration: 0.6,
                ease: "power3.inOut",
                onComplete: () => {
                    gsap.set(ghost, { display: "none" });
                }
            });

            gsap.fromTo(panel,
                { height: 0, opacity: 0 },
                { height: 400, opacity: 1, duration: 0.6, ease: "power3.inOut" }
            );

            gsap.fromTo(".panel-content",
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, delay: 0.3, stagger: 0.1 }
            );
        } else if (isSwitching) {
            gsap.fromTo(".panel-content",
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.3 }
            );
        }
    };

    const handleMouseLeave = () => {
        closeTimeoutRef.current = setTimeout(() => {
            setActiveIdx(null);
            setIsPanelOpen(false);

            gsap.to(panelRef.current, {
                height: 0,
                opacity: 0,
                duration: 0.5,
                ease: "power3.inOut"
            });
        }, 300);
    };

    // Mobile flip handlers
    const handleMobileCardClick = (index: number) => {
        setFlippedCards(prev => {
            const newSet = new Set(prev);
            if (newSet.has(index)) {
                newSet.delete(index);
            } else {
                newSet.add(index);
            }
            return newSet;
        });
    };

    const activeFeature = activeIdx !== null ? FEATURES[activeIdx] : null;

    return (
        <section
            id="transformation"
            ref={sectionRef}
            className="min-h-screen py-24 flex flex-col items-center justify-start bg-ink-black relative z-20"
        >
            <div className="mb-12 text-center px-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">מכאוס — ל-<span className="text-ink-gold">Flow</span></h2>
                <p className="text-xl text-neutral-400 max-w-xl mx-auto">
                    כל שלב בתהליך שלך הופך לאוטומטי.
                </p>
            </div>

            <div
                ref={gridRef}
                className="relative w-full max-w-6xl mx-auto px-4 z-10"
                onMouseLeave={handleMouseLeave}
            >
                {/* 4 Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 w-full">
                    {FEATURES.map((feature, i) => (
                        <div
                            key={feature.id}
                            id={`feature-card-${i}`}
                            className="relative h-[320px] md:h-[220px]"
                            style={{ perspective: '1000px' }}
                        >
                            <div
                                className={clsx(
                                    "feature-card-static absolute inset-0 transition-transform duration-700 cursor-pointer",
                                    "md:transition-none"
                                )}
                                style={{
                                    transformStyle: 'preserve-3d',
                                    transform: flippedCards.has(i) ? 'rotateY(180deg)' : 'rotateY(0deg)'
                                }}
                                onMouseEnter={() => handleMouseEnter(i)}
                                onClick={() => handleMobileCardClick(i)}
                            >
                                {/* Front Face */}
                                <div
                                    className={clsx(
                                        "absolute inset-0 bg-neutral-900/60 backdrop-blur border p-6 md:p-8 rounded-2xl flex flex-col items-center text-center transition-all duration-300 group min-h-full justify-between",
                                        activeIdx === i
                                            ? "border-ink-gold bg-neutral-900 shadow-[0_0_30px_rgba(212,175,55,0.1)]"
                                            : "border-neutral-800 hover:border-neutral-700"
                                    )}
                                    style={{ backfaceVisibility: 'hidden' }}
                                >
                                    <div className="flex flex-col items-center w-full">
                                        <div className={clsx(
                                            "w-14 h-14 rounded-full flex items-center justify-center mb-4 md:mb-6 transition-colors duration-500",
                                            activeIdx === i ? "bg-ink-gold text-ink-black scale-110" : "bg-neutral-800 text-ink-gold"
                                        )}>
                                            <feature.icon size={28} />
                                        </div>
                                        <h3 className={clsx("text-xl font-bold mb-2 md:mb-3 transition-colors", activeIdx === i ? "text-ink-gold" : "text-white")}>
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm text-neutral-400 group-hover:text-neutral-300 transition-colors leading-relaxed">
                                            {feature.short}
                                        </p>
                                    </div>

                                    {activeIdx === i && (
                                        <div className="hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-[3px] bg-ink-gold shadow-[0_0_15px_rgba(212,175,55,1)] rounded-t-full" />
                                    )}
                                </div>

                                {/* Back Face - Mobile Only */}
                                <div
                                    className="absolute inset-0 bg-neutral-900/95 backdrop-blur border border-ink-gold/50 p-6 rounded-2xl flex flex-col text-right md:hidden overflow-y-auto"
                                    style={{
                                        backfaceVisibility: 'hidden',
                                        transform: 'rotateY(180deg)'
                                    }}
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="p-2 bg-ink-gold/10 rounded-full">
                                            <feature.icon size={24} className="text-ink-gold" />
                                        </div>
                                        <h3 className="text-lg font-bold text-ink-gold">{feature.title}</h3>
                                    </div>
                                    <p className="text-sm text-neutral-300 mb-4 leading-relaxed">
                                        {feature.desc}
                                    </p>
                                    <ul className="space-y-2 text-xs text-neutral-400">
                                        {feature.bullets.map((bullet, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <span className="text-ink-gold mt-0.5">•</span>
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop Detail Panel */}
                <div
                    ref={panelRef}
                    className="hidden md:block relative w-full bg-neutral-900/80 backdrop-blur-xl border border-ink-gold/20 rounded-3xl overflow-hidden shadow-2xl"
                    style={{ height: 0, opacity: 0 }}
                    onMouseEnter={() => {
                        if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
                    }}
                    onMouseLeave={handleMouseLeave}
                >
                    {activeFeature && (
                        <div className="h-full flex flex-col md:flex-row p-6 md:p-10 gap-6 md:gap-10 items-center">
                            <div className="w-full md:w-1/3 flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-6 md:border-l border-white/5 md:pl-10 panel-content border-b md:border-b-0 pb-6 md:pb-0">
                                <div className="p-4 bg-ink-gold/10 rounded-2xl border border-ink-gold/20 shrink-0">
                                    <activeFeature.icon size={32} className="text-ink-gold md:w-12 md:h-12" />
                                </div>
                                <div className="text-right">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">{activeFeature.title}</h3>
                                </div>
                            </div>

                            <div className="flex-1 text-right panel-content">
                                <p className="text-neutral-300 leading-relaxed text-base md:text-lg mb-6 md:mb-8">
                                    {activeFeature.desc}
                                </p>

                                <ul className="space-y-3 md:space-y-4">
                                    {activeFeature.bullets.map((bullet, i) => (
                                        <li key={i} className="flex items-start gap-3 panel-content" style={{ transitionDelay: `${i * 0.05}s` }}>
                                            <div className="w-2 h-2 rounded-full bg-ink-gold mt-2 shrink-0" />
                                            <span className="text-neutral-400">{bullet}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>

                {/* Ghost Animation Element */}
                <div ref={ghostRef} className="hidden md:block" style={{ display: "none" }} />
            </div>
        </section>
    );
}
