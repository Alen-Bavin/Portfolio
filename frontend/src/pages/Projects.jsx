import { motion } from 'framer-motion';
import { Cpu, Activity, Zap, Server } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { usePortfolio } from '../hooks/usePortfolio';
import Editable from '../components/Editable';
import { useAdmin } from '../context/AdminContext';

const iconMap = { Activity, Cpu, Zap, Server };

export default function Projects() {
  const { data, loading, error, saveData } = usePortfolio();
  const { isAdmin } = useAdmin();

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-slate-500 font-mono">INITIALIZING_SCHEMATICS...</div>;
  if (error || !data || !data.projects) return <div className="min-h-[80vh] flex items-center justify-center text-red-500 font-mono">ERR_DATA</div>;

  const projects = data.projects;

  const updateProject = (index, field, value) => {
    const newProjects = [...projects];
    newProjects[index] = { ...newProjects[index], [field]: value };
    saveData({ ...data, projects: newProjects });
  };

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4 text-blue-600">
            <Cpu size={40} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase">Engineering Systems</h1>
          <p className="text-xl text-yellow-600 font-mono font-bold tracking-wide mt-4">PRACTICAL APPLICATIONS OF AUTOMATION & ELECTRONICS</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, index) => {
            const IconComponent = iconMap[project.icon] || Activity;

            return (
              <motion.div
                key={project.id || index}
                className="bg-white/90 backdrop-blur-xl border-2 border-blue-100 p-10 rounded-2xl shadow-xl transition-all duration-300 group relative flex flex-col hover:border-yellow-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-8 border border-blue-200 group-hover:bg-yellow-50 group-hover:text-yellow-600 transition-colors">
                  <IconComponent size={32} />
                </div>
                
                <h3 className="text-3xl font-black text-slate-800 mb-4 uppercase tracking-tight">
                  <Editable value={project.title} onSave={v => updateProject(index, 'title', v)} />
                </h3>
                
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-yellow-400 mb-6 rounded-full"></div>

                <div className="text-slate-600 mb-10 leading-relaxed font-medium flex-grow">
                  <Editable value={project.description} onSave={v => updateProject(index, 'description', v)} multiline />
                </div>
                
                <div className="mt-auto">
                  <p className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-3 border-b border-slate-100 pb-2">Technical Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-50 text-blue-700 text-sm font-bold font-mono border border-slate-200 rounded-lg shadow-sm flex items-center gap-1.5">
                        <Editable 
                          value={t} 
                          onSave={(newVal) => {
                            const newTech = [...project.tech];
                            if (newVal.trim() === '') {
                              newTech.splice(i, 1);
                            } else {
                              newTech[i] = newVal.trim();
                            }
                            updateProject(index, 'tech', newTech);
                          }}
                          className="bg-transparent border-none p-0 text-blue-700 font-mono text-sm font-bold w-auto"
                        />
                        {isAdmin && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              const newTech = project.tech.filter((_, idx) => idx !== i);
                              updateProject(index, 'tech', newTech);
                            }}
                            className="text-red-400 hover:text-red-600 transition-colors cursor-pointer font-bold text-sm ml-0.5"
                            title="Remove Tech"
                          >
                            &times;
                          </button>
                        )}
                      </span>
                    ))}
                    {isAdmin && (
                      <button 
                        onClick={() => {
                          const newTech = [...project.tech, "New Tech"];
                          updateProject(index, 'tech', newTech);
                        }}
                        className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-bold font-mono border border-dashed border-blue-300 rounded-lg shadow-sm cursor-pointer transition-colors"
                      >
                        + Add Tech
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {isAdmin && (
          <div className="mt-16 text-center">
            <button 
              onClick={() => {
                const newProjects = [...projects, {
                  id: Date.now().toString(),
                  title: "New Project",
                  description: "Project Description",
                  tech: ["Tech"],
                  icon: "Activity"
                }];
                saveData({ ...data, projects: newProjects });
              }}
              className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold py-4 px-8 rounded-xl border-2 border-blue-300 transition-all shadow-md inline-flex items-center gap-2"
            >
              + Add New Project
            </button>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
