"use client";

import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function AudioManager() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Initialize audio
        audioRef.current = new Audio("/ambient-jet.mp3"); // Placeholder path
        audioRef.current.loop = true;
        audioRef.current.volume = 0.2;

        const handleInteraction = () => {
            if (audioRef.current && !isPlaying) {
                audioRef.current.play().then(() => setIsPlaying(true)).catch(() => { });
            }
            // Remove listeners after first interaction
            window.removeEventListener("click", handleInteraction);
            window.removeEventListener("scroll", handleInteraction);
        };

        window.addEventListener("click", handleInteraction);
        window.addEventListener("scroll", handleInteraction);

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
            window.removeEventListener("click", handleInteraction);
            window.removeEventListener("scroll", handleInteraction);
        };
    }, []); // Empty dependency array to run once

    const toggleAudio = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    return (
        <button
            onClick={toggleAudio}
            className="fixed bottom-8 right-8 z-50 text-white mix-blend-difference opacity-50 hover:opacity-100 transition-opacity"
        >
            {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </button>
    );
}
