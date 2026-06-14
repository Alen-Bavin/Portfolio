import { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Check, X, Edit2 } from 'lucide-react';

export default function Editable({ value, onSave, multiline = false, className = '' }) {
  const { isAdmin } = useAdmin();
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  useEffect(() => { setTempValue(value); }, [value]);

  if (!isAdmin) return <span className={className}>{value}</span>;

  if (isEditing) {
    return (
      <div className="relative inline-flex flex-col w-full gap-2 z-50">
        {multiline ? (
          <textarea 
            value={tempValue} 
            onChange={e => setTempValue(e.target.value)}
            className={`w-full p-3 border-2 border-blue-500 rounded-lg bg-white/95 text-slate-900 shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 ${className}`}
            rows={5}
          />
        ) : (
          <input 
            type="text" 
            value={tempValue} 
            onChange={e => setTempValue(e.target.value)}
            className={`w-full p-2 border-2 border-blue-500 rounded-lg bg-white/95 text-slate-900 shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 ${className}`}
          />
        )}
        <div className="flex gap-2 justify-end absolute -bottom-12 right-0">
          <button onClick={() => { onSave(tempValue); setIsEditing(false); }} className="p-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 shadow-lg transition-transform hover:scale-105">
            <Check size={18} />
          </button>
          <button onClick={() => { setTempValue(value); setIsEditing(false); }} className="p-2 bg-rose-500 text-white rounded-md hover:bg-rose-600 shadow-lg transition-transform hover:scale-105">
            <X size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`group relative inline-flex items-center rounded border-2 border-transparent hover:border-yellow-400 hover:bg-yellow-50 transition-colors p-1 -m-1 cursor-pointer w-full ${className}`} 
      onClick={() => setIsEditing(true)}
      title="Click to edit"
    >
      <span>{value}</span>
      <div className="absolute right-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600 bg-white p-1 rounded-full shadow-md">
        <Edit2 size={14} />
      </div>
    </div>
  );
}
