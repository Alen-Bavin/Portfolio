import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, ShieldAlert, Save, Upload } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const [portfolioData, setPortfolioData] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadMessage, setUploadMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (res.ok) {
        setIsAuthenticated(true);
        setToken(data.token);
        setError('');
        fetchPortfolioData();
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Backend server unreachable. Is it running on port 5000?');
    }
  };

  const fetchPortfolioData = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/portfolio');
      const data = await res.json();
      setPortfolioData(JSON.stringify(data, null, 2));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage('');
    try {
      const parsedData = JSON.parse(portfolioData); // Validate JSON
      const res = await fetch('http://localhost:5000/api/portfolio', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(parsedData)
      });
      
      if (res.ok) {
        setSaveMessage('✅ Successfully synced to server JSON!');
        setTimeout(() => setSaveMessage(''), 3000);
      } else {
        setSaveMessage('❌ Failed to save. Check auth token.');
      }
    } catch (err) {
      setSaveMessage('❌ Invalid JSON format. Please fix syntax errors.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) return;
    setUploadMessage('Uploading...');
    
    const formData = new FormData();
    formData.append('image', uploadFile);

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
        setUploadMessage(`✅ Success! Image URL: ${data.imageUrl}`);
      } else {
        setUploadMessage(`❌ Upload failed: ${data.error}`);
      }
    } catch (err) {
      setUploadMessage('❌ Upload failed.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-md">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md relative overflow-hidden mx-4"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 to-purple-600"></div>
          <div className="flex flex-col items-center text-center mb-8 mt-2">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4">
              <ShieldAlert size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Restricted Access</h2>
            <p className="text-slate-500 text-sm mt-2">Enter your secure administrative passkey.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Admin Passkey"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
                  required
                />
              </div>
              {error && <p className="text-red-500 text-sm mt-2 ml-1">{error}</p>}
            </div>
            <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-slate-900/20">
              Authenticate
            </button>
            <p className="text-center text-xs text-slate-400 mt-4">Hint: default passkey is 'admin123'</p>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <PageWrapper className="p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
            <p className="text-slate-500 mt-1">Manage your portfolio data & assets securely.</p>
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors">
            End Session
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* JSON Editor */}
          <div className="md:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-8 flex flex-col h-[600px]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-slate-800">Direct JSON Data Editor</h2>
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                <Save size={18} /> {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
            {saveMessage && <p className={`mb-4 text-sm font-medium ${saveMessage.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>{saveMessage}</p>}
            
            <textarea
              className="w-full flex-grow bg-slate-900 text-green-400 p-4 rounded-xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              value={portfolioData}
              onChange={(e) => setPortfolioData(e.target.value)}
              spellCheck="false"
            />
          </div>

          {/* Asset Uploader */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-8 h-fit">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Asset Uploader</h2>
            <p className="text-sm text-slate-500 mb-6">Upload images here, then copy the generated URL to use in the JSON editor.</p>
            
            <form onSubmit={handleImageUpload} className="space-y-4">
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setUploadFile(e.target.files[0])}
                className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
              />
              <button 
                type="submit"
                disabled={!uploadFile}
                className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium py-2 rounded-xl transition-colors disabled:opacity-50"
              >
                <Upload size={18} /> Upload Image
              </button>
            </form>
            {uploadMessage && <div className="mt-6 p-4 bg-slate-50 rounded-xl text-sm break-all">{uploadMessage}</div>}
          </div>

        </div>
      </div>
    </PageWrapper>
  );
}
