// app/admin/dashboard/page.tsx
'use client';
import { useState } from 'react';

export default function AdminDashboard() {
  // Stări temporare pentru formulare
  const [seriesTitle, setSeriesTitle] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  
  const [sermonTitle, setSermonTitle] = useState('');
  const [youtubeId, setYoutubeId] = useState('');
  
  const [attachmentCategory, setAttachmentCategory] = useState('Fișă de grup');
  const [fileUrl, setFileUrl] = useState('');

  const handleAddSeries = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Serie nouă: ${seriesTitle}`);
  };

  const handleAddSermon = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Predică adăugată: ${sermonTitle} (YouTube: ${youtubeId})`);
  };

  const handleAddAttachment = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Atașament adăugat: ${attachmentCategory}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Administrare Conținut</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 1. Formular Adăugare Serie */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold mb-4 text-gray-800">1. Adaugă o Serie Nouă</h2>
          <form onSubmit={handleAddSeries} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Titlul Seriei</label>
              <input type="text" value={seriesTitle} onChange={(e) => setSeriesTitle(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">URL Poster (Imagine)</label>
              <input type="url" value={posterUrl} onChange={(e) => setPosterUrl(e.target.value)} required placeholder="https://..." className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Salvează Seria</button>
          </form>
        </div>

        {/* 2. Formular Adăugare Predică (Video) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold mb-4 text-gray-800">2. Adaugă Predică (Video)</h2>
          <form onSubmit={handleAddSermon} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Titlul Mesajului</label>
              <input type="text" value={sermonTitle} onChange={(e) => setSermonTitle(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">YouTube Video ID</label>
              <input type="text" value={youtubeId} onChange={(e) => setYoutubeId(e.target.value)} required placeholder="Ex: dQw4w9WgXcQ" className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
              <p className="text-xs text-gray-500 mt-1">Găsești ID-ul în link-ul de pe YouTube (după "v=").</p>
            </div>
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">Salvează Predica</button>
          </form>
        </div>

        {/* 3. Formular Adăugare Atașament (Fișiere) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-2">
          <h2 className="text-xl font-bold mb-4 text-gray-800">3. Adaugă Atașament (PDF/Doc)</h2>
          <form onSubmit={handleAddAttachment} className="space-y-4 sm:flex sm:space-y-0 sm:space-x-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Categoria Fișierului</label>
              <select value={attachmentCategory} onChange={(e) => setAttachmentCategory(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md p-2">
                <option value="Fișă de grup">Fișă de grup</option>
                <option value="Outline">Outline</option>
                <option value="Note personale">Note personale</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Link Către Fișier (URL)</label>
              <input type="url" value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} required placeholder="Link Google Drive, Dropbox, etc." className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
            </div>
            <button type="submit" className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 w-full sm:w-auto mt-4 sm:mt-0 h-[42px]">
              Atașează
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}