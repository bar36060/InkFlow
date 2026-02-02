export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-ink-black relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">השקעה שמחזירה את עצמה, <br /><span className="text-ink-gold">מהקעקוע הראשון</span>.</h2>
                    <p className="text-neutral-400">בחר את המסלול שמתאים לנפח העבודה שלך.</p>
                </div>

                <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto">

                    {/* Tier 1 */}
                    <div className="p-3 md:p-8 rounded-2xl md:rounded-3xl bg-neutral-900/50 border border-neutral-800 flex flex-col hover:border-neutral-600 transition-colors">
                        <h3 className="text-sm md:text-xl font-bold text-white mb-1 md:mb-2">סטודיו ביתי</h3>
                        <div className="text-lg md:text-3xl font-bold text-ink-silver mb-3 md:mb-6">₪190<span className="text-[10px] md:text-sm font-normal text-neutral-500">/חודש</span></div>
                        <ul className="space-y-2 md:space-y-4 mb-4 md:mb-8 flex-1 text-[10px] md:text-sm text-neutral-300">
                            <li className="flex gap-1 md:gap-2"><CheckMark /> ניהול עד 50 לידים בחודש</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark /> יומן חכם בסיסי</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark /> דף נחיתה אישי</li>
                        </ul>
                        <button className="group relative w-full py-2 md:py-4 text-[10px] md:text-base font-medium transition-all duration-300 overflow-hidden">
                            <div className="absolute inset-0 border-2 border-neutral-700 group-hover:border-ink-gold/50 transition-colors" style={{
                                clipPath: 'polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%)'
                            }} />
                            <span className="relative z-10 text-white group-hover:text-ink-gold transition-colors">התחל ניסיון חינם</span>
                        </button>
                    </div>

                    {/* Tier 2 - Featured */}
                    <div className="p-3 md:p-8 rounded-2xl md:rounded-3xl bg-neutral-900/80 border border-ink-gold/50 flex flex-col relative md:scale-105 shadow-[0_0_40px_rgba(212,175,55,0.1)]">
                        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-ink-gold text-black text-xs font-bold px-3 py-1 rounded-full uppercase">Most Popular</div>
                        <h3 className="text-sm md:text-xl font-bold text-ink-gold mb-1 md:mb-2">Ink-Flow Pro</h3>
                        <div className="text-lg md:text-3xl font-bold text-white mb-3 md:mb-6">₪350<span className="text-[10px] md:text-sm font-normal text-neutral-500">/חודש</span></div>
                        <ul className="space-y-2 md:space-y-4 mb-4 md:mb-8 flex-1 text-[10px] md:text-sm text-neutral-200">
                            <li className="flex gap-1 md:gap-2"><CheckMark color="text-ink-gold" /> הכל מהחבילה הקודמת</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark color="text-ink-gold" /> ללא הגבלת לידים</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark color="text-ink-gold" /> גביית מקדמות באשראי</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark color="text-ink-gold" /> תזכורות וואטסאפ אוטומטיות</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark color="text-ink-gold" /> אינטייק AI מתקדם</li>
                        </ul>
                        <button className="group relative w-full py-2 md:py-4 text-[10px] md:text-base font-bold transition-all duration-300 overflow-hidden">
                            <div className="absolute inset-0" style={{
                                clipPath: 'polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%)',
                                background: 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)'
                            }} />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{
                                clipPath: 'polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%)',
                                background: '#F4D03F'
                            }} />
                            <span className="relative z-10 text-black">התחל עכשיו</span>
                        </button>
                    </div>

                    {/* Tier 3 */}
                    <div className="p-3 md:p-8 rounded-2xl md:rounded-3xl bg-neutral-900/50 border border-neutral-800 flex flex-col hover:border-neutral-600 transition-colors">
                        <h3 className="text-sm md:text-xl font-bold text-white mb-1 md:mb-2">Agency / Multi</h3>
                        <div className="text-lg md:text-3xl font-bold text-ink-silver mb-3 md:mb-6">מותאם אישית</div>
                        <ul className="space-y-2 md:space-y-4 mb-4 md:mb-8 flex-1 text-[10px] md:text-sm text-neutral-300">
                            <li className="flex gap-1 md:gap-2"><CheckMark /> ניהול מספר מקעקעים</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark /> הרשאות גישה למנהל סטודיו</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark /> דוחות כספיים מתקדמים</li>
                            <li className="flex gap-1 md:gap-2"><CheckMark /> API לאינטגרציות</li>
                        </ul>
                        <button className="group relative w-full py-2 md:py-4 text-[10px] md:text-base font-medium transition-all duration-300 overflow-hidden">
                            <div className="absolute inset-0 border-2 border-neutral-700 group-hover:border-ink-gold/50 transition-colors" style={{
                                clipPath: 'polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%)'
                            }} />
                            <span className="relative z-10 text-white group-hover:text-ink-gold transition-colors">צור קשר</span>
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}

function CheckMark({ color = "text-neutral-500" }: { color?: string }) {
    return (
        <svg className={`w-5 h-5 ${color} shrink-0`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
    );
}
