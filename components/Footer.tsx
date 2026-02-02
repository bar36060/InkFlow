export default function Footer() {
    return (
        <footer className="bg-neutral-950 pt-24 pb-12 border-t border-neutral-900 relative">
            <div className="container mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">

                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="font-brand text-5xl text-white font-bold mb-6 tracking-tighter">Ink-Flow</h2>
                        <p className="text-neutral-400 max-w-sm text-lg leading-relaxed">
                            מערכת הניהול הראשונה שנבנתה מהדיו ומעלה.
                            <br />
                            להחזיר את האמנות למרכז, ולהשאיר את הניהול לרובוטים.
                        </p>
                    </div>

                    {/* Links Column */}
                    <div>
                        <h3 className="text-white font-bold mb-6">מפת אתר</h3>
                        <ul className="space-y-4 text-neutral-400">
                            <li><a href="#" className="hover:text-ink-gold transition-colors">בית</a></li>
                            <li><a href="#problem" className="hover:text-ink-gold transition-colors">הסיפור שלנו</a></li>
                            <li><a href="#simulation" className="hover:text-ink-gold transition-colors">סימולציה</a></li>
                            <li><a href="#pricing" className="hover:text-ink-gold transition-colors">מחירים</a></li>
                        </ul>
                    </div>

                    {/* Social / Contact Column */}
                    <div>
                        <h3 className="text-white font-bold mb-6">יצירת קשר</h3>
                        <ul className="space-y-4 text-neutral-400">
                            <li><a href="#" className="hover:text-ink-gold transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-ink-gold transition-colors">WhatsApp</a></li>
                            <li><a href="#" className="hover:text-ink-gold transition-colors">Email</a></li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-600">
                    <div className="flex gap-4 mb-4 md:mb-0">
                        <a href="#" className="hover:text-neutral-400">פרטיות</a>
                        <a href="#" className="hover:text-neutral-400">תנאי שימוש</a>
                        <a href="#" className="hover:text-neutral-400">נגישות</a>
                    </div>
                    <div className="font-mono">
                        © 2026 Ink-Flow. TLV.
                    </div>
                </div>

            </div>
        </footer>
    );
}
