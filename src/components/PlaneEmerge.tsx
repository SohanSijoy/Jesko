"use client";

import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SequenceCanvas from "./SequenceCanvas";
import { useImagePreloader } from "@/hooks/useImagePreloader";

export default function PlaneEmerge() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Map scroll to frame index
    // The prompt says "Link scroll 0.2 to 0.8 to the frame sequence"
    // Since SequenceCanvas takes 0-1, we need to transform the scrollYProgress
    const sequenceProgress = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

    const { images, isLoading } = useImagePreloader("/seq-2", 128);

    return (
        <div ref={containerRef} className="relative h-[300vh] bg-background">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                {isLoading ? (
                    <div className="text-white">Loading Sequence...</div>
                ) : (
                    <SequenceCanvas images={images} progress={sequenceProgress} />
                )}
            </div>
        </div>
    );
}
