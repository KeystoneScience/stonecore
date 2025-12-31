'use client';

export function BohemianBackground() {
    // Helper to generate petal paths
    const createFlower = (x: number, y: number, petals: number, radius: number, rotation: number = 0) => {
        const paths = [];
        for (let i = 0; i < petals; i++) {
            const angle = (i * 360) / petals + rotation;
            const rad = (angle * Math.PI) / 180;
            // Simple petal shape
            paths.push(
                <path
                    key={i}
                    d={`M0,0 Q${radius * 0.5},${-radius * 0.5} ${radius},0 Q${radius * 0.5},${radius * 0.5} 0,0`}
                    transform={`rotate(${angle})`}
                    fill="currentColor"
                    opacity="0.3"
                    strokeWidth="0.1"
                />
            );
        }
        return (
            <g transform={`translate(${x}, ${y})`}>
                {paths}
                <circle cx="0" cy="0" r={radius * 0.15} fill="currentColor" opacity="0.6" />
            </g>
        );
    };

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
            <svg
                className="absolute w-full h-full opacity-[0.18] text-neutral-400"
                viewBox="0 0 400 400"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id="pencil-texture">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" result="noise" />
                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1" />
                    </filter>
                </defs>

                <g filter="url(#pencil-texture)" fill="none" stroke="currentColor" strokeLinecap="round">

                    {/* --- Background Layer (Static) --- */}
                    <g opacity="0.3">
                        {/* Large sweeping vines */}
                        <path d="M-50,450 Q100,300 200,450 T450,300" strokeWidth="0.2" />
                        <path d="M450,-50 Q300,100 200,-50 T-50,100" strokeWidth="0.2" />
                    </g>

                    {/* --- Midground Layer (Static) --- */}
                    <g>
                        {/* Left Side Complex Vine */}
                        <path d="M-20,300 C50,250 20,150 80,100 S150,20 100,-20" strokeWidth="0.4" />
                        <path d="M-10,280 C40,240 60,200 40,150 S20,100 60,50" strokeWidth="0.3" opacity="0.8" />

                        {/* Fibonacci Flowers Left */}
                        {createFlower(80, 100, 5, 15, 10)}   {/* 5 Petals */}
                        {createFlower(40, 150, 3, 10, 45)}   {/* 3 Petals */}
                        {createFlower(120, 60, 2, 8, 90)}    {/* 2 Petals */}

                        {/* Right Side Complex Vine */}
                        <path d="M420,100 C350,150 380,250 320,300 S250,380 300,420" strokeWidth="0.4" />
                        <path d="M410,120 C360,160 340,200 360,250 S380,300 340,350" strokeWidth="0.3" opacity="0.8" />

                        {/* Fibonacci Flowers Right */}
                        {createFlower(320, 300, 8, 18, 0)}   {/* 8 Petals */}
                        {createFlower(360, 250, 13, 22, 15)} {/* 13 Petals */}
                        {createFlower(300, 350, 5, 12, 30)}  {/* 5 Petals */}
                    </g>

                    {/* --- Foreground Layer (Static Accents) --- */}
                    <g opacity="0.6">
                        {/* Bottom Center Flourish */}
                        <g transform="translate(200, 380)">
                            <path d="M0,0 C-30,-50 -60,-40 -90,-80" strokeWidth="0.3" />
                            <path d="M0,0 C30,-50 60,-40 90,-80" strokeWidth="0.3" />
                            {/* Tiny buds (1 petal/dot) */}
                            <circle cx="-90" cy="-80" r="3" fill="currentColor" opacity="0.4" stroke="none" />
                            <circle cx="90" cy="-80" r="3" fill="currentColor" opacity="0.4" stroke="none" />
                        </g>

                        {/* Top Center Flourish */}
                        <g transform="translate(200, 20) rotate(180)">
                            <path d="M0,0 C-20,-30 -40,-20 -60,-50" strokeWidth="0.3" />
                            <path d="M0,0 C20,-30 40,-20 60,-50" strokeWidth="0.3" />
                            {createFlower(0, -50, 3, 8, 0)} {/* 3 Petals */}
                        </g>
                    </g>

                </g>
            </svg>

            {/* Paper Texture Overlay - Warmer */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-[0.4] mix-blend-multiply" />
        </div>
    );
}
