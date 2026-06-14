import { motion } from 'framer-motion';
import { Mail, Zap, Plug } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { usePortfolio } from '../hooks/usePortfolio';
import Editable from '../components/Editable';
import FileUploader from '../components/FileUploader';
import { useAdmin } from '../context/AdminContext';

export default function Home() {
  const { data, loading, error, saveData } = usePortfolio();
  const { isAdmin } = useAdmin();

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-slate-500 font-mono">INITIALIZING_SYSTEM...</div>;
  if (error || !data || !data.profile) return <div className="min-h-[80vh] flex items-center justify-center text-red-500 font-mono">ERR_CONNECTION</div>;

  const { profile } = data;

  const updateProfile = (field, value) => {
    saveData({ ...data, profile: { ...data.profile, [field]: value } });
  };

  return (
    <PageWrapper className="flex flex-col md:flex-row items-center justify-center min-h-[80vh] gap-12">
      <div className="flex-1 space-y-8">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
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
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg text-slate-600 leading-relaxed max-w-2xl font-medium"
        >
          <Editable value={profile.summary} onSave={v => updateProfile('summary', v)} multiline />
        </motion.div>

        <motion.div 
          className="flex flex-wrap gap-4 pt-6 border-t border-slate-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wide transition-all hover:-translate-y-1 shadow-xl shadow-blue-600/30 border border-blue-500">
            <Mail size={18} /> Transmit
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white hover:bg-yellow-50 text-slate-800 border-2 border-slate-200 hover:border-yellow-400 px-8 py-4 rounded-xl font-bold uppercase tracking-wide transition-all hover:-translate-y-1 shadow-sm">
            <Plug size={18} className="text-yellow-600" /> Network
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wide transition-all hover:-translate-y-1 shadow-xl shadow-slate-900/30 border border-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
              GitHub
            </a>
          )}
        </motion.div>
      </div>

      <motion.div 
        className="flex-1 w-full flex justify-center relative"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
      >
        <div className="relative w-72 h-96 md:w-80 md:h-[28rem]">
          <div className="absolute -inset-4 border-2 border-blue-400/30 rounded-[2rem] transform rotate-3 scale-105 pointer-events-none"></div>
          <div className="absolute -inset-4 border-2 border-yellow-400/30 rounded-[2rem] transform -rotate-3 scale-105 pointer-events-none transition-transform duration-700 hover:rotate-0"></div>
          
          <div className="absolute inset-0 bg-white/80 backdrop-blur-md p-3 rounded-3xl shadow-2xl overflow-hidden group border border-white">
            <div className="w-full h-full bg-slate-200 rounded-2xl overflow-hidden relative border border-slate-200">
              <img 
                src={profile.image.startsWith('http') ? profile.image : profile.image} 
                alt={profile.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            {isAdmin && (
              <div className="absolute bottom-4 left-0 right-0 px-4 flex justify-center">
                <FileUploader onUploadSuccess={(url) => updateProfile('image', url)} label="Update Photo" />
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </PageWrapper>
  );
}
