export default function Team() {
    return (
        <section className="py-24 bg-ink-black relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">הצוות מאחורי <span className="text-ink-gold">הדיו</span></h2>
                    <p className="text-neutral-400">חיבור של טכנולוגיה ואמנות.</p>
                </div>

                <div className="grid grid-cols-3 gap-4 md:gap-12 justify-center max-w-6xl mx-auto">
                    <TeamMember name="אלכס" role="CTO & Founder" color="bg-blue-500/10" delay="0s" />
                    <TeamMember name="דנה" role="Creative Director" color="bg-purple-500/10" delay="1s" />
                    <TeamMember name="גיא" role="Artist Relations" color="bg-green-500/10" delay="2s" />
                </div>
            </div>
        </section>
    );
}

function TeamMember({ name, role, color, delay }: { name: string, role: string, color: string, delay: string }) {
    return (
        <div
            className={`w-full h-48 md:h-80 ${color} border border-white/5 rounded-xl md:rounded-2xl flex flex-col items-center justify-center p-3 md:p-6 text-center animate-float hover:scale-105 transition-transform duration-500`}
            style={{ animationDelay: delay }}
        >
            <div className="w-12 md:w-24 h-12 md:h-24 bg-neutral-800 rounded-full mb-2 md:mb-6 border-2 border-white/10 flex items-center justify-center text-sm md:text-2xl font-bold text-white">
                {name[0]}
            </div>
            <h3 className="text-sm md:text-xl font-bold text-white mb-0.5 md:mb-1">{name}</h3>
            <p className="text-ink-gold text-[10px] md:text-sm font-medium uppercase tracking-wider md:tracking-widest">{role}</p>
        </div>
    )
}
