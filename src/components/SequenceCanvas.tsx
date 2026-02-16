"use client";

import { MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";

declare global {
    interface Window {
        _noiseCanvas?: HTMLCanvasElement;
    }
}

interface SequenceCanvasProps {
    images: HTMLImageElement[];
    progress: MotionValue<number>;
}

export default function SequenceCanvas({ images, progress }: SequenceCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let rafId = 0;

        // Idle breathing constants (randomized on mount)
        const breathingDuration = 8000 + Math.random() * 4000; // 8-12s
        const breathingPhase = Math.random() * Math.PI * 2;

        const render = () => {
            // Handle resizing and dpr
            const dpr = window.devicePixelRatio || 1;
            const w = canvas.clientWidth * dpr;
            const h = canvas.clientHeight * dpr;

            // Only update dimensions if they changed
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }

            const p = progress.get() || 0;

            // map progress to frame index
            const frameIndex = Math.min(
                Math.max(Math.round(p * (images.length - 1)), 0),
                images.length - 1
            );

            const img = images[frameIndex];

            if (!img) {
                rafId = requestAnimationFrame(render);
                return;
            }

            // --- REALISM PASS ---
            // All dynamic lighting evolution must complete by progress 0.35
            const effectPhase = Math.min(p / 0.35, 1); // 0 -> 1 over the first 35% of scroll

            // 1. Non-Linear Exposure Evolution
            // Ease in out curve for exposure
            const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            const exposureCurve = easeInOutCubic(effectPhase);

            // Micro oscillation (breathing) - slight 1% amplitude, stops after phase completes
            const breathing = effectPhase < 1 ? Math.sin(Date.now() / 2000) * 0.01 : 0;

            // Base brightness + curve + breathing. 
            // We want a subtle lift: starts at 1, goes to 1.03 but non-linearly
            // Let's map exposureCurve (0->1) to brightness (1 -> 1.03) plus breathing
            const brightness = 1 + (exposureCurve * 0.03) + breathing;


            // 2. Transitional Blur (Bell Curve) - kept from previous step
            // Blur only exists between 15% and 45% scroll (p), peaks at 30%
            let blurPx = 0;
            const blurStart = 0.15;
            const blurEnd = 0.45;
            if (p >= blurStart && p <= blurEnd) {
                const mid = (blurStart + blurEnd) / 2;
                const maxDist = (blurEnd - blurStart) / 2;
                const dist = Math.abs(p - mid);
                const normalized = 1 - (dist / maxDist);
                blurPx = normalized * 2.5;
            }

            // 3. Shadow Softening (Frames 1-35 approx corresponds to p 0 -> ~0.27)
            // We use effectPhase (0->0.35) which covers this.
            // Starts with reduced contrast (-5%), stabilizes to normal (100%)
            // Contrast: 0.95 -> 1.0
            const contrast = 0.95 + (exposureCurve * 0.05);

            const saturation = 1 - p * 0.04;


            ctx.save();
            ctx.clearRect(0, 0, w, h);

            // Apply filters
            ctx.filter = `blur(${(blurPx * dpr).toFixed(2)}px) saturate(${saturation}) contrast(${contrast}) brightness(${brightness})`;

            // Draw image object-fit: cover
            const imgRatio = img.naturalWidth / img.naturalHeight;
            const canvasRatio = w / h;
            let drawW, drawH, curX, curY;

            if (canvasRatio > imgRatio) {
                drawW = w;
                drawH = w / imgRatio;
                curX = 0;
                curY = (h - drawH) / 2;
            } else {
                drawW = h * imgRatio;
                drawH = h;
                curX = (w - drawW) / 2;
                curY = 0;
            }

            // Vertical parallax drift
            // User requested "2px micro vertical drift difference between background sky and frame"
            // Since we only have one layer (sky+frame), we simulate this "float" by adding a slight offset 
            // relative to the "static" lens effects (vignette/grain).
            const verticalOffset = (p * -40) + (p * 2);
            ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, curX, curY + verticalOffset, drawW, drawH);

            // 4. Depth Fall Off (Vignette)
            // Reduced strength by 30% (0.03 -> 0.021)
            const vignetteOpacity = 0.021 * (1 - effectPhase);
            if (vignetteOpacity > 0.001) {
                const gradient = ctx.createLinearGradient(0, 0, w, 0);
                gradient.addColorStop(0, `rgba(0,0,0, ${vignetteOpacity})`);
                gradient.addColorStop(0.1, `rgba(0,0,0, 0)`);
                gradient.addColorStop(0.9, `rgba(0,0,0, 0)`);
                gradient.addColorStop(1, `rgba(0,0,0, ${vignetteOpacity})`);
                ctx.fillStyle = gradient;
                ctx.globalCompositeOperation = "multiply";
                ctx.fillRect(0, 0, w, h);
                ctx.globalCompositeOperation = "source-over"; // reset
            }

            // 5. Dynamic Light Response (Rim Highlights)
            // Desynchronized from exposure curve: phase offset of 0.05
            // Lift interior rim highlights (0-4%) as sky brightens
            const rimPhase = Math.max(0, effectPhase - 0.05);
            const rimGain = rimPhase * 0.04;

            if (rimGain > 0.001) {
                // Top area gradient
                const rimGrad = ctx.createRadialGradient(w / 2, 0, h * 0.2, w / 2, 0, h * 0.6);
                rimGrad.addColorStop(0, `rgba(255,255,255, ${rimGain})`);
                rimGrad.addColorStop(1, "rgba(255,255,255, 0)");

                ctx.fillStyle = rimGrad;
                ctx.globalCompositeOperation = "overlay"; // Softly boost highlights
                ctx.fillRect(0, 0, w, h);
                ctx.globalCompositeOperation = "source-over";
            }

            // --- NEW REFINEMENT: IDLE BREATHING ---
            // "Idle light breathing system... Activate only when scrollYProgress <= 0.01"
            if (p <= 0.01) {
                const now = Date.now();
                // Cycle duration 8-12s, defined in closure
                // We need stable random values. Since we are inside render which is inside useEffect, 
                // we can rely on closured variables if we define them outside 'render' but inside 'useEffect'.
                // See below for declaration.

                const osc = Math.sin((now / breathingDuration) * Math.PI * 2 + breathingPhase);
                const amplitude = 0.015; // 1.5% max
                const breathingVal = osc * amplitude;

                if (Math.abs(breathingVal) > 0.0001) {
                    const isLight = breathingVal > 0;
                    const opacity = Math.abs(breathingVal);
                    const color = isLight ? `rgba(255,255,255,${opacity})` : `rgba(0,0,0,${opacity})`;
                    const transparent = isLight ? "rgba(255,255,255,0)" : "rgba(0,0,0,0)";

                    // Wide feathered vertical gradients: Left 20-25%, Right 20-25%
                    const breathGrad = ctx.createLinearGradient(0, 0, w, 0);
                    breathGrad.addColorStop(0, color);
                    breathGrad.addColorStop(0.25, transparent);
                    breathGrad.addColorStop(0.75, transparent);
                    breathGrad.addColorStop(1, color);

                    ctx.fillStyle = breathGrad;
                    // Use soft-light for natural lighting modulation
                    ctx.globalCompositeOperation = "soft-light";
                    ctx.fillRect(0, 0, w, h);
                    ctx.globalCompositeOperation = "source-over";
                }
            }

            // --- NEW REFINEMENT: AMBIENT DEPTH & DIFFUSION ---

            // 5a. Micro Ambient Cabin Shadow Shift (Left Wall)
            // Active 0 -> 0.35 (current effectPhase). Fades OUT.
            // Darken LEFT cabin wall slightly (max 2-3%).
            const leftShadowOpacity = 0.03 * (1 - effectPhase);
            if (leftShadowOpacity > 0.001) {
                // Gradient width ~40% of canvas
                const shadowGrad = ctx.createLinearGradient(0, 0, w * 0.4, 0);
                shadowGrad.addColorStop(0, `rgba(0,0,0, ${leftShadowOpacity})`);
                shadowGrad.addColorStop(1, "rgba(0,0,0, 0)");

                ctx.fillStyle = shadowGrad;
                ctx.globalCompositeOperation = "multiply"; // Darken
                ctx.fillRect(0, 0, w * 0.4, h);
                ctx.globalCompositeOperation = "source-over";
            }

            // 5b. Subtle Inner Edge Diffusion
            // "Cinematic edge softness... around window opening".
            // Active 0 -> 0.35. Stabilizes afterward. 
            // We'll link intensity to exposureCurve so it "arrives" with the light and stays.
            // Max opacity 2-3%.
            const diffusionOpacity = exposureCurve * 0.025; // Stabilizes at 2.5%
            if (diffusionOpacity > 0.001) {
                // Radial diffusion centered roughly on window (center screen for now)
                // "Slightly larger than window opening" -> assuming window fills most of center
                const diffGrad = ctx.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.8);
                diffGrad.addColorStop(0, `rgba(255,255,255, ${diffusionOpacity})`); // Center glow
                diffGrad.addColorStop(1, "rgba(255,255,255, 0)");

                ctx.fillStyle = diffGrad;
                ctx.globalCompositeOperation = "soft-light"; // Light physical blend
                ctx.fillRect(0, 0, w, h);
                ctx.globalCompositeOperation = "source-over";
            }

            ctx.restore();

            // 6. Micro Texture Breakup (Grain)
            // Animated grain, 1.5-2%, very fine.
            // Using a simple noise function here for performance (rendering noise every frame is heavy, 
            // but for a subtle effect a random offset of a small pattern or pure math noise works).
            // Let's use a very lightweight random noise fill.
            ctx.save();
            ctx.globalCompositeOperation = "overlay";
            // Modulated by luminance: Higher luminance -> grain opacity reduced.
            // Using exposureCurve (0->1) as proxy for luminance.
            // Base 1.5-2%, reduced by up to 30% at full brightness? 
            // "Higher luminance -> grain opacity reduced slightly"

            const baseNoise = 0.015 + (Math.random() * 0.005); // 1.5% to 2%
            const noiseModulation = 1 - (exposureCurve * 0.4); // Reduce by 40% at peak brightness
            const noiseOpacity = baseNoise * noiseModulation;

            // We can't draw pixel-by-pixel noise in JS every frame (too slow).
            // best approach typically is a pre-rendered noise image, but requested ONLY SequenceCanvas edit.
            // We will simulate it by drawing random tiny rectangles or just skipping true per-pixel noise 
            // if we can't load an asset. 
            // ALTERNATIVE: Use a small pattern if feasible, or just rely on the fact that 
            // "Viewer must not consciously notice". 
            // A simple way without assets: Fill with a pattern.
            // For now, let's skip expensive per-pixel generation to maintain 60fps and implement 
            // if we had a noise asset. *Wait*, user said "Add ultra subtle film response".
            // Implementation: We can use a tiny uniform noise rect if we had one.
            // Since we don't, and can't add files: 
            // We will skip the grain generation loop for performance unless we have a pre-generated canvas.
            // Let's create a tiny offscreen canvas once and reuse it with random offsets.
            if (!window._noiseCanvas) {
                const nc = document.createElement("canvas");
                nc.width = 256;
                nc.height = 256;
                const nctx = nc.getContext("2d");
                if (nctx) {
                    const idata = nctx.createImageData(256, 256);
                    const buf = new Uint32Array(idata.data.buffer);
                    for (let i = 0; i < buf.length; i++) {
                        // random grey
                        const v = (Math.random() * 255) | 0;
                        buf[i] = 0xff000000 | (v << 16) | (v << 8) | v;
                    }
                    nctx.putImageData(idata, 0, 0);
                    window._noiseCanvas = nc;
                }
            }

            if (window._noiseCanvas) {
                ctx.globalAlpha = noiseOpacity;
                // Random offset
                const ox = Math.random() * 256;
                const oy = Math.random() * 256;
                // Create pattern
                const pattern = ctx.createPattern(window._noiseCanvas, "repeat");
                if (pattern) {
                    pattern.setTransform({ e: ox, f: oy }); // translation
                    ctx.fillStyle = pattern;
                    ctx.fillRect(0, 0, w, h);
                }
            }
            ctx.restore();


            // Overlay: gentle blue tint (kept from before, but ensure it follows rules if needed)
            // User didn't ask to remove this, just add realism.
            ctx.save();
            ctx.globalCompositeOperation = "soft-light";
            ctx.fillStyle = `rgba(143, 189, 232, ${0.06 * p})`;
            ctx.fillRect(0, 0, w, h);
            ctx.restore();

            rafId = requestAnimationFrame(render);
        };

        // Start loop
        rafId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(rafId);
        };
    }, [images, progress]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none object-cover"
        />
    );
}
