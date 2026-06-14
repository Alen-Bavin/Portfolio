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
                src={profile.image.startsWith('http') ? profile.image : `http://localhost:5000${profile.image}`} 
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
