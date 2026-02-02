import SmoothScroller from "@/components/SmoothScroller";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Transformation from "@/components/Transformation";
import Simulation from "@/components/Simulation";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import Marquee from "@/components/Marquee";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
    return (
        <>
            <CustomCursor />
            <LoadingScreen />
            <SmoothScroller>
                <div className="relative w-full overflow-x-hidden">
                    {/* Noise Overlay */}
                    <div className="noise-overlay" />

                    <Header />

                    <main className="flex flex-col w-full">
                        <Hero />
                        <Marquee />
                        <Problem />
                        <Transformation />
                        <Simulation />
                        <Testimonials />
                        <Pricing />
                        <Team />

                        <Footer />
                    </main>
                </div>
            </SmoothScroller>
        </>
    );
}
