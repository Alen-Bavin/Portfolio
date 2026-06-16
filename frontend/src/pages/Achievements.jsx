import { motion } from 'framer-motion';
import { Lightbulb, Trophy, Star, Medal } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { usePortfolio } from '../hooks/usePortfolio';
import Editable from '../components/Editable';
import FileUploader from '../components/FileUploader';
import { useAdmin } from '../context/AdminContext';

const iconMap = { Trophy, Medal, Star, Lightbulb };

export default function Achievements() {
  const { data, loading, error, saveData, getAssetUrl } = usePortfolio();
  const { isAdmin } = useAdmin();

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-slate-500 font-mono">LOADING_MILESTONES...</div>;
  if (error || !data || !data.achievements) return <div className="min-h-[80vh] flex items-center justify-center text-red-500 font-mono">ERR_FETCH</div>;

  const achievements = data.achievements;

  const updateAchievement = (index, field, value) => {
    const newArr = [...achievements];
    newArr[index] = { ...newArr[index], [field]: value };
    saveData({ ...data, achievements: newArr });
  };

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex items-center justify-center p-4 bg-yellow-100 text-yellow-600 rounded-full mb-6">
            <Lightbulb size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Recognitions</h1>
        </motion.div>

        <div className="relative border-l-4 border-blue-100 ml-8 md:ml-0 md:border-l-0">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-100 via-yellow-200 to-blue-100 -translate-x-1/2"></div>

          <div className="space-y-12">
            {achievements.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Trophy;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id || index}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="absolute left-[-34px] md:left-1/2 md:-translate-x-1/2 w-16 h-16 rounded-full bg-white border-4 border-blue-500 shadow-xl flex items-center justify-center z-10">
                    <IconComponent className="text-blue-600 w-8 h-8" />
                  </div>

                  <div className={`w-full pl-12 md:pl-0 md:w-1/2 ${isEven ? 'md:pl-16 md:text-left' : 'md:pr-16 md:text-right'}`}>
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl hover:border-yellow-400 transition-all group">
                      <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 font-mono text-sm font-bold mb-4 border border-blue-100 rounded-md">
                        <Editable value={item.event} onSave={v => updateAchievement(index, 'event', v)} />
                      </div>
                      <h3 className="text-2xl font-black text-slate-800 mb-2 uppercase tracking-tight">
                        <Editable value={item.title} onSave={v => updateAchievement(index, 'title', v)} />
                      </h3>
                      <p className="text-slate-500 font-medium flex items-center gap-2 justify-start md:justify-start">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                        <Editable value={item.location} onSave={v => updateAchievement(index, 'location', v)} />
                      </p>
                      
                      {item.file && (
                        <a href={getAssetUrl(item.file)} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-800 transition-colors bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg border border-blue-200">
                          View Proof <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        </a>
                      )}
                      
                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <FileUploader onUploadSuccess={url => updateAchievement(index, 'file', url)} label="Upload New Proof" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          
          {isAdmin && (
            <div className="mt-16 text-center relative z-20">
              <button 
                onClick={() => {
                  const newArr = [...achievements, {
                    id: Date.now().toString(),
                    title: "New Achievement",
                    event: "Event",
                    location: "Location",
                    icon: "Trophy"
                  }];
                  saveData({ ...data, achievements: newArr });
                }}
                className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold py-4 px-8 rounded-xl border-2 border-blue-300 transition-all shadow-md inline-flex items-center gap-2"
              >
                + Add New Achievement
              </button>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
