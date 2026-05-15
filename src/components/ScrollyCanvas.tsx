"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 160;

function currentFrame(index: number) {
  return `/sequence/frame_${index.toString().padStart(3, "0")}_delay-0.05s.png`;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>(new Array(FRAME_COUNT));
  const currentFrameIndexRef = useRef(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Transform scroll progress to frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    let isMounted = true;
    const canvas = canvasRef.current;
    // optimization: alpha: false tells the browser the canvas will be completely opaque
    const ctx = canvas?.getContext("2d", { alpha: false }); 
    if (!canvas || !ctx) return;

    // Render logic
    function renderFrame(index: number) {
      if (!canvas || !ctx) return;
      currentFrameIndexRef.current = index;
      
      const targetIndex = Math.round(index);
      let img = imagesRef.current[targetIndex];
      
      // If the target frame is not loaded yet, find the closest previous loaded frame
      if (!img || !img.complete) {
        for (let i = targetIndex - 1; i >= 0; i--) {
          if (imagesRef.current[i] && imagesRef.current[i].complete) {
            img = imagesRef.current[i];
            break;
          }
        }
      }
      
      if (!img || !img.complete) return;
      
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      
      // Multiply by 1.15 (15% zoom) to completely crop out the VEO watermark logo
      const ratio = Math.max(hRatio, vRatio) * 1.15;
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;
      
      ctx.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    }

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(frameIndex.get());
    };
    
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas(); // initial setup

    // Subscribe to framer motion changes
    const unsubscribe = frameIndex.on("change", (latest) => {
      requestAnimationFrame(() => renderFrame(latest));
    });

    // Image preloading logic
    const loadImages = async () => {
      const loadImage = (i: number) => {
        return new Promise<void>((resolve) => {
          if (imagesRef.current[i]) return resolve(); // already loaded
          
          const img = new Image();
          img.decoding = "async"; // Unblock main thread to prevent lag
          img.src = currentFrame(i);
          img.onload = () => {
            if (isMounted) {
              imagesRef.current[i] = img;
              // If this image is the one we are currently trying to view, render it
              if (Math.round(currentFrameIndexRef.current) === i) {
                requestAnimationFrame(() => renderFrame(currentFrameIndexRef.current));
              }
            }
            resolve();
          };
          img.onerror = () => resolve(); // continue even if error
        });
      };

      // 1. Load the first frame immediately
      await loadImage(0);
      if (!isMounted) return;
      
      // Render the first frame as soon as it's loaded
      renderFrame(0);

      // 2. Load the next 10 frames in parallel
      const initialBatch = [];
      for (let i = 1; i <= 10 && i < FRAME_COUNT; i++) {
        initialBatch.push(loadImage(i));
      }
      await Promise.all(initialBatch);

      // 3. Load the rest sequentially in chunks to prevent network/memory freeze
      const chunkSize = 4;
      for (let i = 11; i < FRAME_COUNT; i += chunkSize) {
        if (!isMounted) break;
        const chunk = [];
        for (let j = 0; j < chunkSize && i + j < FRAME_COUNT; j++) {
          chunk.push(loadImage(i + j));
        }
        await Promise.all(chunk);
      }
    };

    loadImages();

    return () => {
      isMounted = false;
      unsubscribe();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [frameIndex]);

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
