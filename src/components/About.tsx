"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/constants/portfolio";

export default function About() {
  return (
    <section className="text-white py-16 md:py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mb-12 md:mb-16" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 text-gray-300 text-base md:text-lg leading-relaxed"
          >
            <p>
              {portfolioData.about.intro}
            </p>
            <p>
              {portfolioData.about.experience}
            </p>
            <p>
              {portfolioData.about.learning}
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-4 md:mt-8">
              {portfolioData.about.details.map((detail, index) => (
                <motion.div 
                  key={detail.label} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="flex flex-col"
                >
                  <span className="text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-wider">{detail.label}</span>
                  <span className="text-sm md:text-base text-white font-medium mt-1">{detail.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d0d] shadow-2xl w-full"
          >
            {/* Window Controls */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs font-mono text-gray-500">atul.ts</span>
            </div>
            
            <div className="p-4 md:p-6 font-mono text-[11px] sm:text-xs md:text-sm leading-loose overflow-x-auto whitespace-pre">
              <pre>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">atul</span>{" "}
                <span className="text-purple-400">=</span> {"{"}
                <br />
                {"  "}name: <span className="text-green-400">"Atul Vishwakarma"</span>,
                <br />
                {"  "}role: <span className="text-green-400">"Frontend Developer"</span>,
                <br />
                {"  "}location: <span className="text-green-400">"Gorakhpur, India"</span>,
                <br />
                {"  "}education: <span className="text-green-400">"B.Sc. CS"</span>,
                <br />
                {"  "}skills: [
                <br />
                {"    "}<span className="text-green-400">"JavaScript"</span>, <span className="text-green-400">"Python"</span>, <span className="text-green-400">"PHP"</span>,
                <br />
                {"    "}<span className="text-green-400">"C"</span>, <span className="text-green-400">"React"</span>, <span className="text-green-400">"Next.js"</span>
                <br />
                {"  "}],
                <br />
                {"  "}passion: <span className="text-green-400">"Building beautiful UIs"</span>,
                <br />
                {"  "}currentlyLearning: <span className="text-green-400">"Fullstack Engineering"</span>
                <br />
                {"}"};
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
