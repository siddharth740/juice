"use client";

import { useEffect, useRef } from "react";

interface ScrollyCanvasProps {
  images: HTMLImageElement[];
  progress: number;
}

export default function ScrollyCanvas({ images, progress }: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const currentFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set high-DPI scaling
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Cover drawing algorithm (mimics object-fit: cover)
    const drawImageCover = (
      context: CanvasRenderingContext2D,
      img: HTMLImageElement,
      width: number,
      height: number
    ) => {
      const imgWidth = img.width;
      const imgHeight = img.height;
      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = width / height;

      let drawWidth = width;
      let drawHeight = height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        // Image is wider than canvas
        drawWidth = height * imgRatio;
        offsetX = (width - drawWidth) / 2;
      } else {
        // Image is taller than canvas
        drawHeight = width / imgRatio;
        offsetY = (height - drawHeight) / 2;
      }

      context.clearRect(0, 0, width, height);
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Animation / Lerp render loop
    const render = () => {
      if (images.length === 0) return;

      const targetFrame = Math.min(
        Math.max(Math.floor(progress * (images.length - 1)), 0),
        images.length - 1
      );

      // Buttery smooth frame LERPing: 0.15 makes it snappy yet fluid
      const diff = targetFrame - currentFrameRef.current;
      currentFrameRef.current += diff * 0.15;

      // Round to nearest frame index
      const activeFrame = Math.round(currentFrameRef.current);
      const img = images[activeFrame];

      if (img && canvas) {
        const rect = canvas.getBoundingClientRect();
        drawImageCover(ctx, img, rect.width, rect.height);
      }

      animationRef.current = requestAnimationFrame(render);
    };

    // Start render loop
    animationRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [images, progress]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      {/* Dynamic ambient background glow that shifts color depending on scroll depth */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000 bg-radial pointer-events-none opacity-30" 
        style={{
          background: progress < 0.35 
            ? "radial-gradient(circle at 50% 50%, rgba(234, 179, 8, 0.08) 0%, transparent 70%)"
            : progress < 0.70 
              ? "radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.08) 0%, transparent 70%)"
              : "radial-gradient(circle at 50% 50%, rgba(234, 179, 8, 0.12) 0%, transparent 70%)"
        }}
      />
      <canvas
        ref={canvasRef}
        className="w-full h-full block object-cover"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, white 10%, white 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, white 10%, white 90%, transparent)",
        }}
      />
    </div>
  );
}
