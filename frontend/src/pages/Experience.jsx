import { motion } from 'framer-motion';
import { GraduationCap, Award, Plug, Zap } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { usePortfolio } from '../hooks/usePortfolio';
import Editable from '../components/Editable';
import FileUploader from '../components/FileUploader';
import { useAdmin } from '../context/AdminContext';

export default function Experience() {
  const { data, loading, error, saveData, getAssetUrl } = usePortfolio();
  const { isAdmin } = useAdmin();

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-slate-500 font-mono">LOADING_DATABANKS...</div>;
  if (error || !data || !data.experience) return <div className="min-h-[80vh] flex items-center justify-center text-red-500 font-mono">ERR_FETCH</div>;

  const exp = data.experience;

  const updateEdu = (index, field, value) => {
    const newArr = [...exp.education];
    newArr[index] = { ...newArr[index], [field]: value };
    saveData({ ...data, experience: { ...exp, education: newArr } });
  };

  const updateCert = (index, field, value) => {
    const newArr = [...exp.certifications];
    newArr[index] = { ...newArr[index], [field]: value };
    saveData({ ...data, experience: { ...exp, certifications: newArr } });
  };

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        
        {/* Left Column: Education & Certifications */}
        <div className="lg:col-span-7 space-y-16">
          
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-4 mb-10 border-b-2 border-slate-200 pb-4">
              <div className="p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-600/30">
                <GraduationCap size={28} />
              </div>
              <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Academic Record</h2>
            </div>
            
            <div className="relative border-l-2 border-blue-200 ml-6 space-y-12">
              {exp.education.map((edu, i) => (
                <div key={edu.id || i} className="relative pl-10 group">
                  <div className={`absolute w-6 h-6 border-4 border-white ${i === 0 ? 'bg-blue-600' : 'bg-slate-400'} -left-[13px] top-1 rounded-full shadow-md`}></div>
                  <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">
                    <Editable value={edu.degree} onSave={v => updateEdu(i, 'degree', v)} />
                  </h3>
                  <h4 className="text-blue-600 font-bold mb-3 font-mono tracking-wide text-sm mt-1">
                    <Editable value={edu.institution} onSave={v => updateEdu(i, 'institution', v)} />
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-slate-500 font-mono text-sm bg-slate-100 px-3 py-1 rounded-md border border-slate-200">
                      <Editable value={edu.period} onSave={v => updateEdu(i, 'period', v)} />
                    </span>
                    <span className="text-slate-900 font-bold font-mono text-sm bg-blue-50 px-3 py-1 rounded-md border border-blue-200">
                      <Editable value={edu.score} onSave={v => updateEdu(i, 'score', v)} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            {isAdmin && (
              <button 
                onClick={() => {
                  const newArr = [...exp.education, {
                    id: Date.now().toString(),
                    degree: "New Degree",
                    institution: "Institution Name",
                    period: "Year",
                    score: "Score"
                  }];
                  saveData({ ...data, experience: { ...exp, education: newArr } });
                }}
                className="mt-8 bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold py-3 px-4 rounded-lg border border-blue-300 transition-colors flex items-center gap-2 text-sm w-full justify-center shadow-sm"
              >
                + Add New Education Entry
              </button>
            )}
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-10 border-b-2 border-slate-200 pb-4">
              <div className="p-3 bg-yellow-500 text-white rounded-xl shadow-lg shadow-yellow-500/30">
                <Award size={28} />
              </div>
              <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Certifications</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {exp.certifications.map((cert, i) => (
                <div key={cert.id || i} className="bg-white p-6 border-2 border-slate-200 rounded-2xl shadow-md hover:border-yellow-400 transition-colors group flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-slate-800 mb-4 leading-tight">
                      <Editable value={cert.name} onSave={v => updateCert(i, 'name', v)} />
                    </h4>
                    <span className="text-xs font-black font-mono text-yellow-700 bg-yellow-50 px-3 py-1 border border-yellow-200 rounded-md inline-block text-center uppercase tracking-widest mb-4">
                      <Editable value={cert.date} onSave={v => updateCert(i, 'date', v)} />
                    </span>
                  </div>
                  
                  {cert.file && (
                    <a href={getAssetUrl(cert.file)} target="_blank" rel="noreferrer" className="mt-4 flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-800 transition-colors bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg justify-center border border-blue-200">
                      View Document 
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                  )}
                  
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <FileUploader onUploadSuccess={url => updateCert(i, 'file', url)} label="Upload PDF/Image" />
                  </div>
                </div>
              ))}
              
              {isAdmin && (
                <button 
                  onClick={() => {
                    const newArr = [...exp.certifications, {
                      id: Date.now().toString(),
                      name: "New Certification",
                      date: "Date",
                      file: ""
                    }];
                    saveData({ ...data, experience: { ...exp, certifications: newArr } });
                  }}
                  className="sm:col-span-2 mt-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 font-bold py-4 px-4 rounded-xl border border-yellow-300 transition-colors flex items-center gap-2 text-sm w-full justify-center shadow-sm"
                >
                  + Add New Certification
                </button>
              )}
            </div>
          </motion.section>

        </div>

        {/* Right Column: Skills */}
        <div className="lg:col-span-5">
          
          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-blue-900 text-white p-10 rounded-3xl border-t-8 border-yellow-400 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex items-center gap-4 mb-12 border-b border-blue-800 pb-6">
              <div className="p-3 bg-white/10 text-yellow-400 rounded-xl">
                <Plug size={28} />
              </div>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-white">Technical Arsenal</h2>
            </div>

            <div className="space-y-10 relative z-10">
              <div>
                <h3 className="text-xs font-bold text-blue-300 mb-5 tracking-widest uppercase flex items-center gap-2">
                  <Zap size={14}/> Core Competencies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.core.map((skill, i) => (
                    <span key={i} className="bg-blue-800/50 text-white px-4 py-2 rounded-lg text-sm font-medium border border-blue-700 hover:bg-blue-700 transition-colors cursor-default">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-yellow-400 mb-5 tracking-widest uppercase flex items-center gap-2">
                  <Zap size={14}/> Software & Toolchains
                </h3>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.tools.map((tool, i) => (
                    <span key={i} className="bg-yellow-500/20 text-yellow-100 border border-yellow-500/30 px-4 py-2 rounded-lg text-sm font-bold font-mono hover:bg-yellow-500/40 transition-colors cursor-default">{tool}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-400 mb-5 tracking-widest uppercase flex items-center gap-2">
                  <Zap size={14}/> Soft Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.soft.map((skill, i) => (
                    <span key={i} className="text-slate-200 px-4 py-2 rounded-lg text-sm font-medium border-l-2 border-slate-600 bg-slate-800/30">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

        </div>
      </div>
    </PageWrapper>
  );
}
