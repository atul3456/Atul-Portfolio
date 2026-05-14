"use client";

import { motion, MotionValue, useTransform, useSpring } from "framer-motion";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  // Add a spring to smooth out the scroll progress for a buttery cinematic feel
  const smoothProgress = useSpring(progress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Section 1: 0% to 20% (Centered)
  const opacity1 = useTransform(smoothProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const scale1 = useTransform(smoothProgress, [0, 0.2], [1, 1.2]);
  const filter1 = useTransform(smoothProgress, [0, 0.15, 0.2], ["blur(0px)", "blur(0px)", "blur(20px)"]);
  const y1 = useTransform(smoothProgress, [0, 0.2], ["0vh", "-10vh"]);

  // Section 2: 25% to 50% (Left aligned)
  const opacity2 = useTransform(smoothProgress, [0.2, 0.25, 0.45, 0.5], [0, 1, 1, 0]);
  const x2 = useTransform(smoothProgress, [0.2, 0.3, 0.45, 0.5], ["-10vw", "0vw", "0vw", "-10vw"]);
  const filter2 = useTransform(smoothProgress, [0.2, 0.25, 0.45, 0.5], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  // Section 3: 55% to 75% (Right aligned)
  const opacity3 = useTransform(smoothProgress, [0.5, 0.55, 0.7, 0.75], [0, 1, 1, 0]);
  const x3 = useTransform(smoothProgress, [0.5, 0.55, 0.7, 0.75], ["10vw", "0vw", "0vw", "10vw"]);
  const filter3 = useTransform(smoothProgress, [0.5, 0.55, 0.7, 0.75], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  // Section 4: 80% to 100% (Matrixed Atul sequence)
  const opacity4 = useTransform(smoothProgress, [0.75, 0.8], [0, 1]);
  const filter4 = useTransform(smoothProgress, [0.75, 0.8], ["blur(20px)", "blur(0px)"]);
  const scale4 = useTransform(smoothProgress, [0.75, 0.8, 1], [0.8, 1, 1.1]);
  
  // Crossfade for the final name transition
  const name1Opacity = useTransform(smoothProgress, [0.85, 0.9], [1, 0]);
  const name2Opacity = useTransform(smoothProgress, [0.85, 0.9], [0, 1]);
  const name1Filter = useTransform(smoothProgress, [0.85, 0.9], ["blur(0px)", "blur(10px)"]);
  const name2Filter = useTransform(smoothProgress, [0.85, 0.9], ["blur(10px)", "blur(0px)"]);

  return (
    <div className="absolute inset-0 h-full w-full pointer-events-none overflow-hidden">
      
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1, scale: scale1, filter: filter1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
      >
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-2 drop-shadow-2xl uppercase">
          Atul Vishwakarma.
        </h1>
        <p className="text-xl md:text-3xl text-gray-300 font-light tracking-widest drop-shadow-lg uppercase">
          Creative Developer.
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, x: x2, filter: filter2 }}
        className="absolute inset-0 flex flex-col items-start justify-center p-8 md:p-24"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-2xl max-w-2xl leading-tight">
          I build digital<br />experiences.
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-xl drop-shadow-lg leading-relaxed">
          Turning complex problems into simple, beautiful, and intuitive designs using modern web technologies.
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, x: x3, filter: filter3 }}
        className="absolute inset-0 flex flex-col items-end justify-center text-right p-8 md:p-24"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-2xl max-w-2xl leading-tight">
          Bridging design<br />and engineering.
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-xl drop-shadow-lg leading-relaxed">
          From pixel-perfect frontend UIs to robust Python backend systems.
        </p>
      </motion.div>

      {/* Section 4 */}
      <motion.div
        style={{ opacity: opacity4, scale: scale4, filter: filter4 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
      >
        <div className="relative h-32 flex items-center justify-center w-full">
          <motion.h1 
            style={{ opacity: name1Opacity, filter: name1Filter }}
            className="absolute text-6xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl uppercase"
          >
            Atul Vishwakarma
          </motion.h1>
          <motion.h1 
            style={{ opacity: name2Opacity, filter: name2Filter }}
            className="absolute text-6xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_0_30px_rgba(34,211,238,0.5)] uppercase"
          >
            Matrixed Atul
          </motion.h1>
        </div>
      </motion.div>
    </div>
  );
}
