import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Upload, Loader2 } from 'lucide-react';

export default function FileUploader({ onUploadSuccess, label = "Upload Asset" }) {
  const { token, isAdmin } = useAdmin();
  const [loading, setLoading] = useState(false);

  if (!isAdmin) return null;

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        onUploadSuccess(data.imageUrl);
      } else {
        alert("Upload failed.");
      }
    } catch (err) {
      alert("Error uploading file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative mt-2 z-50">
      <input 
        type="file" 
        onChange={handleUpload} 
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        accept="image/*,application/pdf"
      />
      <div className="flex items-center gap-2 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 px-3 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors justify-center shadow-sm">
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
        {loading ? "Uploading..." : label}
      </div>
    </div>
  );
}
