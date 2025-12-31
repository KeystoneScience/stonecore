'use client';

import { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    rotation: number;
    rotationSpeed: number;
    type: 'leaf1' | 'leaf2' | 'petal';
    color: string;
}

export function FloatingParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);
    const mouse = useRef({ x: -1000, y: -1000 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Initialize particles
        const particleCount = 40;
        const colors = ['#A7C957', '#6A994E', '#BC4749', '#F2E8CF']; // Earthy palette

        for (let i = 0; i < particleCount; i++) {
            particles.current.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 8 + 4,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02,
                type: Math.random() > 0.6 ? 'leaf1' : Math.random() > 0.3 ? 'leaf2' : 'petal',
                color: colors[Math.floor(Math.random() * colors.length)],
            });
        }

        const drawLeaf1 = (ctx: CanvasRenderingContext2D, size: number) => {
            ctx.beginPath();
            ctx.ellipse(0, 0, size, size / 2, 0, 0, Math.PI * 2);
            ctx.fill();
        };

        const drawLeaf2 = (ctx: CanvasRenderingContext2D, size: number) => {
            ctx.beginPath();
            ctx.moveTo(0, -size);
            ctx.bezierCurveTo(size / 2, -size / 2, size / 2, size / 2, 0, size);
            ctx.bezierCurveTo(-size / 2, size / 2, -size / 2, -size / 2, 0, -size);
            ctx.fill();
        };

        const drawPetal = (ctx: CanvasRenderingContext2D, size: number) => {
            ctx.beginPath();
            ctx.arc(0, 0, size / 1.5, 0, Math.PI * 2);
            ctx.fill();
        }

        const animate = () => {
            if (!canvas || !ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.current.forEach((p) => {
                // Movement
                p.x += p.vx;
                p.y += p.vy;
                p.rotation += p.rotationSpeed;

                // Mouse interaction (repel)
                const dx = p.x - mouse.current.x;
                const dy = p.y - mouse.current.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const maxDistance = 200;

                if (distance < maxDistance) {
                    const force = (maxDistance - distance) / maxDistance;
                    const angle = Math.atan2(dy, dx);
                    p.vx += Math.cos(angle) * force * 0.05;
                    p.vy += Math.sin(angle) * force * 0.05;
                }

                // Friction
                p.vx *= 0.99;
                p.vy *= 0.99;

                // Wrap around screen
                if (p.x < -50) p.x = canvas.width + 50;
                if (p.x > canvas.width + 50) p.x = -50;
                if (p.y < -50) p.y = canvas.height + 50;
                if (p.y > canvas.height + 50) p.y = -50;

                // Draw
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = 0.6;

                if (p.type === 'leaf1') drawLeaf1(ctx, p.size);
                else if (p.type === 'leaf2') drawLeaf2(ctx, p.size);
                else drawPetal(ctx, p.size);

                ctx.restore();
            });

            requestAnimationFrame(animate);
        };

        animate();

        const handleMouseMove = (e: MouseEvent) => {
            mouse.current = { x: e.clientX, y: e.clientY };
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-0"
            style={{ width: '100%', height: '100%' }}
        />
    );
}
