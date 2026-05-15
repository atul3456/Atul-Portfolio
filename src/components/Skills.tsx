"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/constants/portfolio";

export default function Skills() {
  return (
    <section className="text-white py-16 md:py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-rose-900/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">Skills & Tools</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-amber-500 mb-12 md:mb-16" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {portfolioData.skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col gap-3"
            >
              <div className="flex justify-between items-end">
                <span className="text-lg font-medium text-gray-200">{skill.name}</span>
                <span className="text-sm font-mono text-amber-400">{skill.level}%</span>
              </div>
              
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden relative">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                >
                  <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/30 blur-[2px]" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
