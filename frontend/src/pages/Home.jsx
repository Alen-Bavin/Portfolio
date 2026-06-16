import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Zap, Plug } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { usePortfolio } from '../hooks/usePortfolio';
import Editable from '../components/Editable';
import FileUploader from '../components/FileUploader';
import { useAdmin } from '../context/AdminContext';

// Helper function to generate an organic, jagged path for lightning
const generateLightningPath = (xStart, yStart, xEnd, yEnd, segments = 18, sway = 3.5) => {
  let path = `M ${xStart} ${yStart}`;
  let currX = xStart;
  let currY = yStart;
  const dy = (yEnd - yStart) / segments;
  const dx = (xEnd - xStart) / segments;
  
  const points = [[currX, currY]];
  for (let i = 1; i <= segments; i++) {
    // Generate organic jagged displacements
    const displacement = (Math.random() - 0.5) * sway * 2;
    currX += dx + displacement;
    currY += dy;
    path += ` L ${currX} ${currY}`;
    points.push([currX, currY]);
  }
  return { path, points };
};

// Main generator for lightning bolt with secondary branches
const generateLightningWithBranches = (includeFlash = false) => {
  const xStart = 15 + Math.random() * 70;
  // Make the bolt travel slightly diagonal or straight down
  const xEnd = xStart + (Math.random() - 0.5) * 25;
  const { path: mainPath, points: mainPoints } = generateLightningPath(xStart, 0, xEnd, 100, 18, 4);
  
  const branches = [];
  // Spawn branches along the middle sections of the main trunk
  mainPoints.forEach(([px, py], idx) => {
    if (idx > 3 && idx < 15 && Math.random() < 0.16 && branches.length < 3) {
      const direction = Math.random() > 0.5 ? 1 : -1;
      const bxEnd = px + direction * (12 + Math.random() * 18);
      const byEnd = py + (15 + Math.random() * 20);
      const { path: branchPath } = generateLightningPath(px, py, bxEnd, Math.min(byEnd, 100), 8, 2);
      branches.push(branchPath);
    }
  });
  
  return {
    id: Date.now() + Math.random(),
    mainPath,
    branches,
    flash: includeFlash
  };
};

export default function Home() {
  const { data, loading, error, saveData, getAssetUrl } = usePortfolio();
  const { isAdmin } = useAdmin();
  const [lightningTriggers, setLightningTriggers] = useState([]);
  const [isIntro, setIsIntro] = useState(true);

  useEffect(() => {
    if (loading || error || !data || !data.profile) return;
    
    const triggerLightning = (includeFlash = false) => {
      const newBolt = generateLightningWithBranches(includeFlash);
      setLightningTriggers(prev => [...prev, newBolt]);
      
      // Clean up bolt once its animation finishes
      setTimeout(() => {
        setLightningTriggers(prev => prev.filter(bolt => bolt.id !== newBolt.id));
      }, 500);
    };

    // Intense opening sequence: sequence of strikes mimicking a real electrical storm
    const t0 = setTimeout(() => triggerLightning(true), 150);
    const t1 = setTimeout(() => triggerLightning(false), 300);
    const t2 = setTimeout(() => triggerLightning(true), 750);
    const t3 = setTimeout(() => triggerLightning(true), 1300);
    const t4 = setTimeout(() => triggerLightning(false), 1450);
    const t5 = setTimeout(() => triggerLightning(true), 2000);

    // End intro sequence after 2.6 seconds to start the shrinking transition
    const endIntroTimer = setTimeout(() => {
      setIsIntro(false);
    }, 2600);

    // Periodic ambient storm elements while on the page
    const interval = setInterval(() => {
      const shouldFlash = Math.random() > 0.45;
      triggerLightning(shouldFlash);
      
      // 35% chance of rapid double strikes
      if (Math.random() < 0.35) {
        setTimeout(() => triggerLightning(false), 180);
      }
    }, 5500 + Math.random() * 4500);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(endIntroTimer);
      clearInterval(interval);
    };
  }, [loading, error, data]);

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-slate-500 font-mono">INITIALIZING_SYSTEM...</div>;
  if (error || !data || !data.profile) return <div className="min-h-[80vh] flex items-center justify-center text-red-500 font-mono">ERR_CONNECTION</div>;

  const { profile } = data;

  const updateProfile = (field, value) => {
    saveData({ ...data, profile: { ...data.profile, [field]: value } });
  };

  return (
    <>
      {/* Full-Screen Landing Thunder/Lightning Intro Overlay */}
      <AnimatePresence>
        {isIntro && (
          <motion.div
            key="landing-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 bg-slate-950 z-[100] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Ambient deep tech background */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 opacity-90 pointer-events-none" />
            
            <motion.div 
              className="absolute w-[85vw] h-[85vw] max-w-[650px] max-h-[650px] rounded-full bg-blue-500/10 blur-[130px] pointer-events-none"
              animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Programmatic lightning bolts with branching */}
            {lightningTriggers.map(bolt => (
              <div key={bolt.id} className="absolute inset-0 w-full h-full pointer-events-none z-20">
                {/* Full screen lightning flash overlay with organic multi-flicker keyframes */}
                {bolt.flash && (
                  <motion.div 
                    className="absolute inset-0 bg-blue-50 z-[110]"
                    animate={{ opacity: [0, 0.8, 0.05, 0.65, 0] }}
                    transition={{ duration: 0.45, times: [0, 0.15, 0.25, 0.4, 1] }}
                  />
                )}
                
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Main Bolt Glow */}
                  <motion.path 
                    d={bolt.mainPath}
                    stroke="#60a5fa"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    filter="blur(4px) drop-shadow(0 0 16px #2563eb)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                  {/* Main Bolt Bright Core */}
                  <motion.path 
                    d={bolt.mainPath}
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                  
                  {/* Branching secondary lines */}
                  {bolt.branches.map((b, idx) => (
                    <g key={idx}>
                      {/* Branch Glow */}
                      <motion.path 
                        d={b}
                        stroke="#93c5fd"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        filter="blur(1px) drop-shadow(0 0 8px #3b82f6)"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1, opacity: [0, 0.8, 0.8, 0] }}
                        transition={{ duration: 0.35, delay: 0.06, ease: "easeOut" }}
                      />
                      {/* Branch Core */}
                      <motion.path 
                        d={b}
                        stroke="#ffffff"
                        strokeWidth="0.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1, opacity: [0, 0.8, 0.8, 0] }}
                        transition={{ duration: 0.3, delay: 0.06, ease: "easeOut" }}
                      />
                    </g>
                  ))}
                </svg>
              </div>
            ))}

            {/* Centered Large Portrait */}
            <div className="relative w-80 h-[28rem] md:w-[32rem] md:h-[40rem] flex items-center justify-center z-10">
              <motion.img 
                layoutId="profile-image-shared"
                src={getAssetUrl(profile.image)} 
                alt={profile.name} 
                className="w-full h-full object-contain object-bottom filter drop-shadow(0 0 35px rgba(59, 130, 246, 0.9)) drop-shadow(0 0 60px rgba(59, 130, 246, 0.55))"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 70, damping: 15 }}
              />
            </div>

            <div className="absolute bottom-10 z-10 text-center font-mono text-sm tracking-[0.3em] text-blue-400/80 uppercase animate-pulse">
              Initializing Bio-Electrical Interface...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Home Page Layout */}
      <PageWrapper className={`flex flex-col-reverse md:flex-row items-center justify-center min-h-[80vh] gap-12 pt-8 pb-16 md:pb-24 ${isIntro ? 'opacity-0 h-[80vh] overflow-hidden pointer-events-none' : 'opacity-100 transition-opacity duration-1000'}`}>
        
        {/* Left Column (Desktop) / Bottom Column (Mobile): Profile Details */}
        <div className="flex-1 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isIntro ? 0 : 1, x: isIntro ? -50 : 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-yellow-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 border-l-4 border-yellow-500 pl-4 bg-yellow-50/50 py-1 w-fit pr-4 rounded-r-lg">
              <Zap size={16} />
              <Editable value={profile.title} onSave={v => updateProfile('title', v)} />
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter">
              <Editable value={profile.name} onSave={v => updateProfile('name', v)} className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500" />
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: isIntro ? 0 : 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-slate-600 leading-relaxed max-w-2xl font-medium"
          >
            <Editable value={profile.summary} onSave={v => updateProfile('summary', v)} multiline />
          </motion.div>

          <motion.div 
            className="flex flex-row gap-2 md:gap-4 pt-6 border-t border-slate-200 w-full justify-between md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isIntro ? 0 : 1, y: isIntro ? 20 : 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <a href={`mailto:${profile.email}`} className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 md:gap-2 bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-3 md:px-8 md:py-4 rounded-xl text-xs md:text-sm font-bold uppercase tracking-wide transition-all hover:-translate-y-1 shadow-xl shadow-blue-600/30 border border-blue-50">
              <Mail size={15} className="shrink-0 md:w-[18px] md:h-[18px]" /> Transmit
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 md:gap-2 bg-white hover:bg-yellow-50 text-slate-800 border-2 border-slate-200 hover:border-yellow-400 px-2.5 py-3 md:px-8 md:py-4 rounded-xl text-xs md:text-sm font-bold uppercase tracking-wide transition-all hover:-translate-y-1 shadow-sm">
              <Plug size={15} className="text-yellow-600 shrink-0 md:w-[18px] md:h-[18px]" /> Network
            </a>
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noreferrer" className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 md:gap-2 bg-slate-900 hover:bg-slate-700 text-white px-2.5 py-3 md:px-8 md:py-4 rounded-xl text-xs md:text-sm font-bold uppercase tracking-wide transition-all hover:-translate-y-1 shadow-xl shadow-slate-900/30 border border-slate-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 md:w-[18px] md:h-[18px]"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
                GitHub
              </a>
            )}
          </motion.div>
        </div>

        {/* Right Column (Desktop) / Top Column (Mobile): Glowing Cutout Portrait (No Card) */}
        <motion.div 
          className="flex-1 w-full flex justify-center relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isIntro ? 0 : 1, scale: isIntro ? 0.8 : 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-full max-w-xs md:max-w-md flex items-center justify-center group -translate-y-12 md:-translate-y-24">
            {/* Portrait Image (Morphs smoothly from the landing intro state) */}
            <motion.img 
              layoutId="profile-image-shared"
              src={getAssetUrl(profile.image)} 
              alt={profile.name} 
              className="w-full h-auto max-h-[26rem] md:max-h-[34rem] object-contain relative z-10 transition-transform duration-700 group-hover:scale-105"
              animate={{ 
                filter: [
                  "drop-shadow(0 0 3px #2563eb) drop-shadow(0 0 10px #3b82f6) drop-shadow(0 0 25px rgba(59, 130, 246, 0.75))",
                  "drop-shadow(0 0 5px #2563eb) drop-shadow(0 0 15px #3b82f6) drop-shadow(0 0 35px rgba(59, 130, 246, 0.9))",
                  "drop-shadow(0 0 3px #2563eb) drop-shadow(0 0 10px #3b82f6) drop-shadow(0 0 25px rgba(59, 130, 246, 0.75))"
                ]
              }}
              transition={{ 
                filter: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            />
            {isAdmin && (
              <div className="absolute bottom-4 left-0 right-0 px-4 flex justify-center z-30">
                <FileUploader onUploadSuccess={(url) => updateProfile('image', url)} label="Update Photo" />
              </div>
            )}
          </div>
        </motion.div>

      </PageWrapper>
    </>
  );
}
