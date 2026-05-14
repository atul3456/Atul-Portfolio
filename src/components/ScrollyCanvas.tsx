"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { useScroll, useTransform, MotionValue } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 160;

function currentFrame(index: number) {
  return `/sequence/frame_${index.toString().padStart(3, "0")}_delay-0.05s.png`;
}

interface ScrollyCanvasProps {
  // no props needed
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Transform scroll progress to frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // Preload images
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(frameIndex.get());
    };
    
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas(); // initial setup

    // Render logic
    function renderFrame(index: number) {
      const img = images[Math.round(index)];
      if (!img || !img.complete) return;
      
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      
      // Object-fit: cover logic
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      
      // Multiply by 1.15 (15% zoom) to completely crop out the VEO watermark logo
      const ratio = Math.max(hRatio, vRatio) * 1.15;
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;
      
      ctx?.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    }
    
    // Subscribe to framer motion changes
    const unsubscribe = frameIndex.on("change", (latest) => {
      requestAnimationFrame(() => renderFrame(latest));
    });

    // Render the first frame initially if it's loaded
    if (images[0].complete) {
      renderFrame(0);
    } else {
      images[0].onload = () => renderFrame(0);
    }

    return () => {
      unsubscribe();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover z-0"
        />
        {/* Overlay content */}
        <div className="absolute inset-0 z-10">
          <Overlay progress={scrollYProgress} />
        </div>
      </div>
    </div>
  );
}
