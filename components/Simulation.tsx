"use client";

import { useState, useEffect, useRef } from "react";
import { Send, User, Bot, Check } from "lucide-react";
import clsx from "clsx";

type Message = {
    id: string;
    role: "user" | "system";
    text: string;
    type?: "text" | "options" | "deposit";
    options?: string[];
    delay?: number;
};

const FLOW_SCRIPT: Message[] = [
    { id: "1", role: "system", text: "היי! ברוכים הבאים ל-InkFlow. אני העוזר החכם של הסטודיו. איך אפשר לעזור היום?", type: "text" },
    { id: "2", role: "system", text: "בחר סגנון קעקוע:", type: "options", options: ["ריאליסטי", "אולד סקול", "גיאומטרי"] },
];

export default function Simulation() {
    const [messages, setMessages] = useState<Message[]>([FLOW_SCRIPT[0]]);
    const [isTyping, setIsTyping] = useState(false);
    const [step, setStep] = useState(0);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleOptionClick = (option: string) => {
        // 1. Add User Choice
        const userMsg: Message = { id: Date.now().toString(), role: "user", text: option };
        setMessages((prev) => [...prev, userMsg]);
        setIsTyping(true);

        // 2. Simulate System Response (Deterministic Logic)
        setTimeout(() => {
            let nextSystemMsgs: Message[] = [];

            if (step === 0) {
                nextSystemMsgs = [
                    { id: "s1", role: "system", text: `מעולה, ${option} זה המומחיות שלנו. איפה תרצה למקם את הקעקוע?` },
                    { id: "s2", role: "system", text: "בחר מיקום:", type: "options", options: ["זרוע", "רגל", "גב", "אחר"] }
                ];
                setStep(1);
            } else if (step === 1) {
                nextSystemMsgs = [
                    { id: "s3", role: "system", text: "אחלה בחירה. כדי לשריין לך תור ייעוץ, אני צריך מקדמה סמלית של ₪100 שירדו ממחיר הקעקוע." },
                    { id: "s4", role: "system", text: "לחץ כאן לתשלום מאובטח:", type: "deposit", options: ["שולם בהצלחה ✅"] }
                ];
                setStep(2);
            } else if (step === 2) {
                nextSystemMsgs = [
                    { id: "s5", role: "system", text: "תודה! המקדמה התקבלה. התור שלך שוריין ל-14.02 בשעה 10:00." },
                    { id: "s6", role: "system", text: "שלחתי לך כרגע הנחיות הכנה לוואטסאפ. נתראה בסטודיו! 🤘" }
                ];
                setStep(3); // End
            }

            setIsTyping(false);
            setMessages((prev) => [...prev, ...nextSystemMsgs]);
        }, 1500);
    };

    return (
        <section id="simulation" className="min-h-screen py-24 bg-ink-charcoal relative flex items-center justify-center">
            <div className="absolute inset-0 bg-ink-black opacity-50" />

            <div className="relative z-10 container mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">

                {/* Left Side: Context */}
                <div className="w-full md:w-1/2 text-center md:text-right">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">תראה איך זה <span className="text-ink-gold">עובד באמת</span>.</h2>
                    <p className="text-lg text-neutral-400 mb-8 max-w-lg">
                        בלי אנשי מכירות, בלי לחכות על הקו.
                        המערכת מנהלת שיחה שלמה, מסננת לא רציניים, וסוגרת לך תור ביומן כולל מקדמה.
                        <br /><br />
                        <strong className="text-white">נסה את הסימולציה כאן משמאל (או למטה במובייל) &rarr;</strong>
                    </p>
                </div>

                {/* Right Side: The Device/Chat */}
                <div className="w-full md:w-1/3 mx-auto">
                    <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl h-[500px] md:h-[600px] flex flex-col relative">
                        {/* Mock Header */}
                        <div className="bg-neutral-800 p-4 flex items-center gap-3 border-b border-neutral-700">
                            <div className="w-10 h-10 bg-ink-gold rounded-full flex items-center justify-center text-ink-black font-bold">IF</div>
                            <div>
                                <div className="font-bold text-sm text-white">InkFlow Assistant</div>
                                <div className="text-xs text-green-400 flex items-center gap-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> מחובר
                                </div>
                            </div>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-950/50 scrollbar-thin">
                            {messages.map((msg) => (
                                <div key={msg.id} className={clsx(
                                    "flex flex-col max-w-[85%]",
                                    msg.role === "user" ? "self-start items-start" : "self-end items-end" // RTL: User left, System right? Actually standard chat UI: User (Me) usually Right, System (Other) Left.
                                    // Wait, in Hebew/RTL standard:
                                    // "Me" (User) is usually on the Right? Or Left? 
                                    // Whatsapp Hebrew: Me = Left (Green), Other = Right (White).
                                    // Let's stick to: Me = Left side styling, System = Right side styling for RTL logic if we assume standard direction.
                                    // Actually, let's just use CSS classes to force positions to be clear.
                                )}>
                                    <div className={clsx(
                                        "p-3 rounded-2xl text-sm mb-1 shadow-sm",
                                        msg.role === "user"
                                            ? "bg-ink-gold text-ink-black rounded-br-none ml-auto" // User on Right (RTL 'start' is right) - Wait, in flex-col with RTL, items-start is right.
                                            : "bg-neutral-800 text-neutral-200 rounded-bl-none mr-auto" // System on Left
                                    )}>
                                        {msg.text}
                                    </div>

                                    {/* Options Render */}
                                    {msg.type === "options" && (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {msg.options?.map((opt) => (
                                                <button
                                                    key={opt}
                                                    onClick={() => handleOptionClick(opt)}
                                                    disabled={step === 3}
                                                    className="text-xs bg-neutral-700 hover:bg-neutral-600 text-white px-3 py-2 rounded-full transition-colors border border-neutral-600"
                                                >
                                                    {opt}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {/* Deposit Render */}
                                    {msg.type === "deposit" && (
                                        <div className="mt-2 w-full">
                                            <button
                                                onClick={() => handleOptionClick("שולם")}
                                                className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-all"
                                            >
                                                <CreditCard size={16} /> תשלום מאובטח (Apple Pay)
                                            </button>
                                        </div>
                                    )}

                                </div>
                            ))}

                            {isTyping && (
                                <div className="self-end mr-auto bg-neutral-800 p-3 rounded-2xl rounded-bl-none w-16">
                                    <div className="flex gap-1 justify-center">
                                        <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                        <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                        <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Placeholder */}
                        <div className="p-4 bg-neutral-900 border-t border-neutral-800 flex gap-2">
                            <input
                                disabled
                                placeholder="רק האוטומציה עונה כרגע..."
                                className="flex-1 bg-neutral-950 border border-neutral-800 rounded-full px-4 py-2 text-sm text-neutral-500 cursor-not-allowed"
                            />
                            <button disabled className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center text-neutral-600">
                                <Send size={18} />
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}

function CreditCard({ size }: { size: number }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="20" height="14" x="2" y="5" rx="2" />
            <line x1="2" x2="22" y1="10" y2="10" />
        </svg>
    )
}
