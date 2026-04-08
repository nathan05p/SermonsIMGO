import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAppData } from '../../context/AppDataContext'
import { Plus, Edit2, LogOut } from 'lucide-react'
import { Series } from '../../types'

export default function AdminDashboard() {
  const { series, isAuthenticated, logout, addSeries } = useAppData()
  const [isAdding, setIsAdding] = useState(false)
  const [newSeriesData, setNewSeriesData] = useState({ title: '', description: '', thumbnail: '' })

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />

  const handleAddSeries = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newSeriesData.title) return

    const newSeries: Series = {
      id: newSeriesData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newSeriesData.title,
      description: newSeriesData.description,
      thumbnail: newSeriesData.thumbnail || 'https://placehold.co/600x600/f4f4f5/18181b?text=New+Series',
      messageCount: 0,
      messages: []
    }
    
    addSeries(newSeries)
    setIsAdding(false)
    setNewSeriesData({ title: '', description: '', thumbnail: '' })
  }

  return (
    <div className="animate-fade-in px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
        <h1 className="text-4xl sm:text-5xl font-serif font-black text-imago-charcoal tracking-tight">Dashboard</h1>
        <button onClick={logout} className="flex items-center justify-center w-full sm:w-auto gap-2 px-6 py-3 bg-white hover:bg-zinc-50 text-imago-charcoal font-sans font-bold uppercase tracking-widest text-xs transition-colors border border-imago-charcoal">
          <LogOut size={16} strokeWidth={2} /> Sign Out
        </button>
      </div>

      <div className="bg-white border border-imago-charcoal p-6 sm:p-10 mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12 border-b border-imago-charcoal pb-6">
          <h2 className="text-2xl font-serif font-bold text-imago-charcoal tracking-tight">Current Series</h2>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-4 bg-imago-charcoal hover:bg-black text-white font-sans font-bold uppercase tracking-widest text-xs transition-colors"
          >
            <Plus size={16} strokeWidth={2} /> Add Series
          </button>
        </div>

        {isAdding && (
          <form onSubmit={handleAddSeries} className="bg-zinc-50 p-6 sm:p-8 border border-zinc-200 mb-12 space-y-6 animate-slide-up">
            <div>
              <label className="block text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-2">Series Title*</label>
              <input required type="text" value={newSeriesData.title} onChange={e => setNewSeriesData({...newSeriesData, title: e.target.value})} className="w-full bg-white border border-zinc-200 px-4 py-4 text-imago-charcoal font-sans focus:border-imago-charcoal outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-2">Description</label>
              <textarea value={newSeriesData.description} onChange={e => setNewSeriesData({...newSeriesData, description: e.target.value})} className="w-full bg-white border border-zinc-200 px-4 py-4 text-imago-charcoal font-sans focus:border-imago-charcoal outline-none min-h-[120px] transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-2">Thumbnail URL</label>
              <input type="text" value={newSeriesData.thumbnail} onChange={e => setNewSeriesData({...newSeriesData, thumbnail: e.target.value})} className="w-full bg-white border border-zinc-200 px-4 py-4 text-imago-charcoal font-sans focus:border-imago-charcoal outline-none transition-colors" placeholder="https://..." />
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4">
              <button type="button" onClick={() => setIsAdding(false)} className="px-8 py-4 bg-white hover:bg-zinc-50 text-imago-charcoal border border-imago-charcoal font-sans font-bold uppercase tracking-widest text-xs transition-colors">Cancel</button>
              <button type="submit" className="px-8 py-4 bg-imago-charcoal hover:bg-black text-white font-sans font-bold uppercase tracking-widest text-xs transition-colors">Save Series</button>
            </div>
          </form>
        )}

        <div className="grid gap-4 sm:gap-6">
          {series.map(s => (
            <div key={s.id} className="flex flex-col sm:flex-row gap-6 items-center bg-zinc-50 p-6 transition-all border border-zinc-200 hover:border-imago-charcoal">
              <div className="w-full sm:w-32 aspect-[4/3] shrink-0 overflow-hidden bg-zinc-200">
                <img src={s.thumbnail} className="w-full h-full object-cover" alt={s.title} />
              </div>
              <div className="flex-1 text-center sm:text-left w-full">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-imago-charcoal tracking-tight mb-2">{s.title}</h3>
                <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-imago-gold border border-zinc-200 bg-white px-3 py-1 w-max mx-auto sm:mx-0">{s.messageCount} messages</div>
              </div>
              <Link 
                to={`/admin/series/${s.id}`} 
                className="flex items-center justify-center gap-2 px-6 py-4 bg-white hover:bg-zinc-100 border border-imago-charcoal text-imago-charcoal font-sans font-bold uppercase tracking-widest text-xs transition-colors w-full sm:w-auto shrink-0"
              >
                <Edit2 size={16} strokeWidth={2} /> Manage
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
