import type { Metadata } from "next";
import { Heebo, Outfit } from "next/font/google"; // Heebo for Hebrew, Outfit for Brand
import "./globals.css";
import React from 'react';
import CustomCursor from "@/components/CustomCursor";

const heebo = Heebo({
    subsets: ["hebrew", "latin"],
    variable: "--font-heebo",
    weight: ["300", "400", "700", "900"],
});

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
    weight: ["400", "700"],
});

export const metadata: Metadata = {
    title: "Ink-Flow | מערכת ניהול לאמני קעקועים",
    description: "הפוך את הכאוס לסיסטם. ניהול לידים, יומן ומקדמות מבוסס AI - לאמני קעקועים בלבד.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="he" dir="rtl" className={`${heebo.variable} ${outfit.variable}`}>
            {/* Note: Lenis setup will be in a client component wrapper */}
            <body className="bg-ink-black text-ink-silver antialiased overflow-x-hidden selection:bg-ink-gold selection:text-ink-black">
                <CustomCursor />
                {children}
            </body>
        </html>
    );
}
