"use client";

import { useEffect, useRef } from "react";

export default function HeroParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const mouse = { x: -1000, y: -1000 };

        const drawHexagon = (
            context: CanvasRenderingContext2D,
            x: number,
            y: number,
            size: number,
            fillStyle?: string,
            strokeStyle?: string,
            lineWidth: number = 1
        ) => {
            context.beginPath();
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI / 3) * i - Math.PI / 6;
                const hx = x + size * Math.cos(angle);
                const hy = y + size * Math.sin(angle);
                if (i === 0) context.moveTo(hx, hy);
                else context.lineTo(hx, hy);
            }
            context.closePath();
            if (fillStyle) {
                context.fillStyle = fillStyle;
                context.fill();
            }
            if (strokeStyle) {
                context.strokeStyle = strokeStyle;
                context.lineWidth = lineWidth;
                context.stroke();
            }
        };

        // Honeycomb grid
        const hexSize = 50;
        const hexHeight = hexSize * Math.sqrt(3);
        const gridOffsetX = hexSize * 1.5;
        const gridOffsetY = hexHeight;

        class FloatingHex {
            x: number;
            y: number;
            size: number;
            vx: number;
            vy: number;
            rotation: number;
            rotationSpeed: number;
            baseOpacity: number;
            pulsePhase: number;
            layer: number;
            filled: boolean;
            color: { r: number; g: number; b: number };

            constructor(layer: number) {
                this.layer = layer;
                this.x = Math.random() * width;
                this.y = Math.random() * height;

                if (layer === 0) {
                    this.size = Math.random() * 12 + 6;
                    this.vx = (Math.random() - 0.5) * 0.2;
                    this.vy = (Math.random() - 0.5) * 0.2;
                    this.baseOpacity = Math.random() * 0.15 + 0.1;
                    this.color = { r: 212, g: 175, b: 55 };
                } else if (layer === 1) {
                    this.size = Math.random() * 18 + 12;
                    this.vx = (Math.random() - 0.5) * 0.35;
                    this.vy = (Math.random() - 0.5) * 0.35;
                    this.baseOpacity = Math.random() * 0.2 + 0.15;
                    this.color = { r: 244, g: 208, b: 63 };
                } else {
                    this.size = Math.random() * 28 + 18;
                    this.vx = (Math.random() - 0.5) * 0.5;
                    this.vy = (Math.random() - 0.5) * 0.5;
                    this.baseOpacity = Math.random() * 0.25 + 0.2;
                    this.color = { r: 255, g: 220, b: 80 };
                }

                this.rotation = Math.random() * Math.PI * 2;
                this.rotationSpeed = (Math.random() - 0.5) * 0.015 * (layer + 1);
                this.pulsePhase = Math.random() * Math.PI * 2;
                this.filled = Math.random() > 0.5;
            }

            update(time: number) {
                this.x += this.vx;
                this.y += this.vy;
                this.rotation += this.rotationSpeed;

                // Boundary wrapping
                if (this.x < -100) this.x = width + 100;
                if (this.x > width + 100) this.x = -100;
                if (this.y < -100) this.y = height + 100;
                if (this.y > height + 100) this.y = -100;

                // Mouse pushes particles away
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const pushRange = 140;

                if (dist < pushRange) {
                    const angle = Math.atan2(dy, dx);
                    const force = (pushRange - dist) / pushRange;
                    const push = force * 2.5;

                    this.x -= Math.cos(angle) * push;
                    this.y -= Math.sin(angle) * push;
                }
            }

            draw(time: number, context: CanvasRenderingContext2D) {
                context.save();
                context.translate(this.x, this.y);
                context.rotate(this.rotation);

                const pulse = Math.sin(time * 0.0015 + this.pulsePhase) * 0.25 + 0.75;
                const finalOpacity = this.baseOpacity * pulse;

                const glowSize = [12, 18, 25][this.layer];
                context.shadowBlur = glowSize;
                context.shadowColor = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${finalOpacity * 0.5})`;

                const colorStr = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${finalOpacity})`;

                if (this.filled) {
                    drawHexagon(
                        context,
                        0,
                        0,
                        this.size,
                        `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${finalOpacity * 0.2})`,
                        colorStr,
                        2.5
                    );
                } else {
                    drawHexagon(
                        context,
                        0,
                        0,
                        this.size,
                        undefined,
                        colorStr,
                        2
                    );
                }

                context.restore();
            }
        }

        const layers: FloatingHex[][] = [[], [], []];
        for (let i = 0; i < 25; i++) layers[0].push(new FloatingHex(0));
        for (let i = 0; i < 20; i++) layers[1].push(new FloatingHex(1));
        for (let i = 0; i < 15; i++) layers[2].push(new FloatingHex(2));

        let animationTime = 0;

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            animationTime++;

            // Honeycomb grid
            for (let row = -1; row < height / gridOffsetY + 2; row++) {
                for (let col = -1; col < width / gridOffsetX + 2; col++) {
                    const offsetY = row % 2 === 0 ? 0 : hexHeight / 2;
                    const x = col * gridOffsetX;
                    const y = row * gridOffsetY + offsetY;

                    // Distance from mouse
                    const dx = mouse.x - x;
                    const dy = mouse.y - y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // Center fade - less aggressive
                    const centerDist = Math.sqrt(
                        Math.pow(x - width / 2, 2) + Math.pow(y - height / 2, 2)
                    );
                    const maxDist = Math.sqrt(width * width + height * height) / 2;
                    const fadeOut = 1 - Math.min(centerDist / maxDist, 1) * 0.35;

                    // Gentle wave - reduced amplitude
                    const wavePhase = Math.sin(animationTime * 0.003 + col * 0.12 + row * 0.12);
                    const pulse = wavePhase * 0.2 + 0.85;

                    // Base opacity - always visible with minimum threshold
                    let baseOpacity = 0.3 * fadeOut * pulse;
                    let opacity = Math.max(baseOpacity, 0.15);
                    let lineWidth = 0.8;

                    // Mouse light reveals grid
                    const revealRadius = 120;
                    if (dist < revealRadius) {
                        const proximity = (revealRadius - dist) / revealRadius;
                        opacity = Math.min(opacity + proximity * 0.3, 0.65);
                        lineWidth += proximity * 1.2;

                        ctx.shadowBlur = proximity * 15;
                        ctx.shadowColor = `rgba(212, 175, 55, ${proximity * 0.3})`;
                    }

                    drawHexagon(
                        ctx,
                        x,
                        y,
                        hexSize * 0.85,
                        undefined,
                        `rgba(212, 175, 55, ${opacity})`,
                        lineWidth
                    );

                    ctx.shadowBlur = 0;
                }
            }

            // Draw floating particles
            layers[0].forEach(hex => {
                hex.update(animationTime);
                hex.draw(animationTime, ctx);
            });

            layers[1].forEach(hex => {
                hex.update(animationTime);
                hex.draw(animationTime, ctx);
            });

            layers[2].forEach(hex => {
                hex.update(animationTime);
                hex.draw(animationTime, ctx);
            });

            // Mouse light glow - desktop only (hide on mobile)
            const isMobile = width < 768;
            if (mouse.x > 0 && mouse.y > 0 && !isMobile) {
                const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 100);
                gradient.addColorStop(0, 'rgba(255, 230, 100, 0.2)');
                gradient.addColorStop(0.3, 'rgba(244, 208, 63, 0.12)');
                gradient.addColorStop(0.6, 'rgba(212, 175, 55, 0.05)');
                gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');

                ctx.fillStyle = gradient;
                ctx.fillRect(mouse.x - 100, mouse.y - 100, 200, 200);
            }

            requestAnimationFrame(animate);
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e: MouseEvent) => {
            // Direct viewport coordinates (canvas is inset-0, fills viewport)
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouseMove);
        animate();

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 z-0 pointer-events-none opacity-65"
        />
    );
}
