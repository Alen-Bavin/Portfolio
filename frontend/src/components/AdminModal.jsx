import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminModal() {
  const { showAdminModal, setShowAdminModal, login } = useAdmin();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (res.ok) {
        login(data.token);
        setPassword('');
        setError('');
      } else {
        triggerError('Invalid access sequence.');
      }
    } catch {
      triggerError('System unreachable.');
    }
  };

  const triggerError = (msg) => {
    setError(msg);
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  if (!showAdminModal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1, x: shake ? [-10, 10, -10, 10, 0] : 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="bg-white/95 border border-blue-200 p-8 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden mx-4"
        >
          <button onClick={() => setShowAdminModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-blue-600 transition-colors">
            <X size={20} />
          </button>
          
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mb-4 border border-blue-200 shadow-inner">
              <Shield size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">System Override</h2>
            <p className="text-slate-500 text-sm mt-2 font-medium">Input authorization key to access inline data & asset editing protocols.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Authorization Key"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-mono tracking-widest text-center text-blue-900"
              required
            />
            {error && <p className="text-rose-500 text-sm text-center font-medium">{error}</p>}
            <button type="submit" className="w-full bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-800 hover:to-blue-600 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-blue-600/30">
              Authenticate
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
