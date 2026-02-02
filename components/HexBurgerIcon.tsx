"use client";

interface HexBurgerIconProps {
    isOpen?: boolean;
    className?: string;
}

export default function HexBurgerIcon({ isOpen = false, className = "" }: HexBurgerIconProps) {
    return (
        <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            className={className}
            fill="none"
        >
            <defs>
                <linearGradient id="hexBurgerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#F4D03F" />
                </linearGradient>
            </defs>

            {/* Hexagonal Container - Subtle */}
            <polygon
                points="16,3 27,9 27,23 16,29 5,23 5,9"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                opacity="0.3"
                className="transition-all duration-300"
            />

            {/* Hamburger Lines with Hexagonal Edges */}
            <g className="transition-all duration-300">
                {/* Top Line */}
                <path
                    d="M 10,11 L 22,11"
                    stroke="url(#hexBurgerGrad)"
                    strokeWidth="2"
                    strokeLinecap="square"
                    className="transition-all duration-300 origin-center"
                />

                {/* Middle Line - Hexagonal Accent */}
                <g opacity={isOpen ? "0" : "1"} className="transition-opacity duration-200">
                    <path
                        d="M 10,16 L 14,16"
                        stroke="url(#hexBurgerGrad)"
                        strokeWidth="2"
                        strokeLinecap="square"
                    />
                    <circle cx="16" cy="16" r="1.5" fill="url(#hexBurgerGrad)" />
                    <path
                        d="M 18,16 L 22,16"
                        stroke="url(#hexBurgerGrad)"
                        strokeWidth="2"
                        strokeLinecap="square"
                    />
                </g>

                {/* Bottom Line */}
                <path
                    d="M 10,21 L 22,21"
                    stroke="url(#hexBurgerGrad)"
                    strokeWidth="2"
                    strokeLinecap="square"
                    className="transition-all duration-300 origin-center"
                />
            </g>

            {/* Corner Hex Details */}
            <g opacity="0.4">
                <polygon points="8,8 9,7.5 10,8 9,8.5" fill="currentColor" />
                <polygon points="22,8 23,7.5 24,8 23,8.5" fill="currentColor" />
                <polygon points="8,24 9,23.5 10,24 9,24.5" fill="currentColor" />
                <polygon points="22,24 23,23.5 24,24 23,24.5" fill="currentColor" />
            </g>
        </svg>
    );
}
