"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import SequenceCanvas from "./SequenceCanvas";
import { useImagePreloader } from "@/hooks/useImagePreloader";

export default function PlaneMorph() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const { images, isLoading } = useImagePreloader("/seq-3", 128);

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-background">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {isLoading ? (
                    <div className="flex h-full items-center justify-center text-white">Loading Morph...</div>
                ) : (
                    <SequenceCanvas images={images} progress={scrollYProgress} />
                )}
            </div>
        </div>
    );
}
