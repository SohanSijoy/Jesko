"use client";

export default function GrainOverlay() {
    return (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden mix-blend-overlay opacity-[0.03]">
            <svg className="absolute h-full w-full animate-grain">
                <filter id="noise">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.6"
                        stitchTiles="stitch"
                    />
                </filter>
                <rect width="100%" height="100%" filter="url(#noise)" />
            </svg>
        </div>
    );
}
