import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function GridBackground() {
  const [windowSize, setWindowSize] = useState({ width: 1000, height: 800 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-white">
      {/* PCB Schematic Lines (SVG Pattern) */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pcb-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#2563eb" strokeWidth="0.5"/>
            <circle cx="40" cy="40" r="2.5" fill="#2563eb" />
            <circle cx="0" cy="40" r="1.5" fill="#eab308" />
            <circle cx="40" cy="0" r="1.5" fill="#2563eb" />
            <path d="M 40 40 L 80 80 M 40 40 L 0 80 M 40 40 L 80 0" fill="none" stroke="#2563eb" strokeWidth="1" strokeDasharray="4,4"/>
            <path d="M 40 40 L 60 20 L 80 20" fill="none" stroke="#eab308" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pcb-grid)" />
      </svg>

      {/* Animated Electrons traveling on traces */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1.5 h-1.5 rounded-full ${i % 3 === 0 ? 'bg-yellow-400 shadow-[0_0_12px_4px_rgba(250,204,21,0.9)]' : 'bg-blue-400 shadow-[0_0_12px_4px_rgba(59,130,246,0.9)]'}`}
          initial={{
            x: Math.random() * windowSize.width,
            y: Math.random() * windowSize.height,
            opacity: 0
          }}
          animate={{
            x: [null, Math.random() * windowSize.width],
            y: [null, Math.random() * windowSize.height],
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 6 + Math.random() * 8,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
        />
      ))}
      
      {/* Dynamic Ambient Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-500/10 blur-[120px]"
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-yellow-500/10 blur-[120px]"
      />
    </div>
  );
}
