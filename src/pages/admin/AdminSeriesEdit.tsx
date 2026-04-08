import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useAppData } from '../../context/AppDataContext'
import { Message, AttachedFile } from '../../types'
import { ArrowLeft, Save, Plus, Trash2, Youtube, Edit2 } from 'lucide-react'

export default function AdminSeriesEdit() {
  const { id } = useParams<{ id: string }>()
  const { series, isAuthenticated, updateSeries } = useAppData()
  
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />

  const currentSeries = series.find(s => s.id === id)
  const [messages, setMessages] = useState<Message[]>(currentSeries?.messages || [])
  
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null)
  
  const [formData, setFormData] = useState<{
    title: string; speaker: string; date: string; youtubeUrl: string; files: AttachedFile[];
  }>({ title: '', speaker: '', date: '', youtubeUrl: '', files: [] })

  if (!currentSeries) return <div className="text-imago-charcoal text-center py-10 font-serif font-bold text-2xl">Series not found</div>

  const handleSaveSeries = () => {
    updateSeries({
      ...currentSeries,
      messages: messages,
      messageCount: messages.length
    })
    alert('Changes saved successfully!')
  }

  const handleAddOrEditMessage = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingMsgId) {
      setMessages(messages.map(m => m.id === editingMsgId ? { ...m, ...formData } : m))
      setEditingMsgId(null)
    } else {
      const newMsg: Message = {
        id: `msg-${Date.now()}`,
        ...formData
      }
      setMessages([...messages, newMsg])
    }
    
    setFormData({ title: '', speaker: '', date: '', youtubeUrl: '', files: [] })
  }

  const startEdit = (msg: Message) => {
    setEditingMsgId(msg.id)
    setFormData({
      title: msg.title,
      speaker: msg.speaker,
      date: msg.date,
      youtubeUrl: msg.youtubeUrl || '',
      files: [...msg.files]
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteMessage = (msgId: string) => {
    if(confirm('Are you sure you want to delete this message?')) {
      setMessages(messages.filter(m => m.id !== msgId))
    }
  }

  const addFileRow = () => setFormData({ ...formData, files: [...formData.files, { name: '', url: '' }] })
  
  const updateFileRow = (index: number, key: 'name' | 'url', value: string) => {
    const updated = [...formData.files]
    updated[index][key] = value
    setFormData({ ...formData, files: updated })
  }

  const removeFileRow = (index: number) => {
    setFormData({ ...formData, files: formData.files.filter((_, i) => i !== index) })
  }

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-6 mb-10 border-b border-imago-charcoal pb-6">
        <Link to="/admin" className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 hover:text-imago-charcoal transition-colors">
          <ArrowLeft size={16} strokeWidth={2} /> Back to Dashboard
        </Link>
        <button onClick={handleSaveSeries} className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-imago-charcoal hover:bg-black text-white font-sans font-bold uppercase tracking-widest text-xs transition-colors">
          <Save size={16} strokeWidth={2} /> Save Changes
        </button>
      </div>

      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-serif font-black text-imago-charcoal mb-4 tracking-tight leading-tight">Edit: <span className="text-imago-gold">{currentSeries.title}</span></h1>
        <p className="text-sm font-sans font-bold uppercase tracking-widest text-zinc-500">Manage messages and attachments. Don't forget to push Save Changes.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 sm:gap-10">
        <div className="col-span-1 lg:order-last">
          <form onSubmit={handleAddOrEditMessage} className="bg-white p-6 sm:p-8 border border-imago-charcoal sticky top-24">
            <h3 className="text-2xl font-serif font-bold text-imago-charcoal mb-6 tracking-tight">{editingMsgId ? 'Edit Message' : 'New Message'}</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-2">Message Title*</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-white border border-zinc-200 px-4 py-4 text-imago-charcoal font-sans focus:border-imago-charcoal outline-none transition-colors" />
              </div>
              
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-2">Speaker</label>
                  <input type="text" value={formData.speaker} onChange={e => setFormData({...formData, speaker: e.target.value})} className="w-full bg-white border border-zinc-200 px-4 py-4 text-imago-charcoal font-sans focus:border-imago-charcoal outline-none transition-colors" />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-2">Date</label>
                  <input type="text" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-white border border-zinc-200 px-4 py-4 text-imago-charcoal font-sans focus:border-imago-charcoal outline-none transition-colors" placeholder="e.g., 15 May 2024" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-2 flex items-center gap-2"><Youtube size={16} /> YouTube URL</label>
                <input type="text" value={formData.youtubeUrl} onChange={e => setFormData({...formData, youtubeUrl: e.target.value})} className="w-full bg-white border border-zinc-200 px-4 py-4 text-imago-charcoal font-sans focus:border-imago-charcoal outline-none transition-colors" placeholder="https://www.youtube.com/embed/..." />
              </div>

              <div className="pt-6 border-t border-zinc-200">
                <label className="flex items-center justify-between text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-4">
                  Attachments
                  <button type="button" onClick={addFileRow} className="flex items-center text-imago-gold hover:text-imago-charcoal transition-colors">
                    <Plus size={16} strokeWidth={2} /> Add
                  </button>
                </label>
                
                <div className="space-y-3">
                  {formData.files.map((file, i) => (
                    <div key={i} className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-zinc-50 p-3 border border-zinc-200">
                      <input type="text" placeholder="Name" value={file.name} onChange={e => updateFileRow(i, 'name', e.target.value)} className="w-full sm:w-[80px] shrink-0 bg-white border border-zinc-200 px-3 py-2 text-sm text-imago-charcoal focus:border-imago-charcoal outline-none font-sans" />
                      <input type="text" placeholder="File URL" value={file.url} onChange={e => updateFileRow(i, 'url', e.target.value)} className="flex-1 w-full bg-white border border-zinc-200 px-3 py-2 text-sm text-imago-charcoal focus:border-imago-charcoal outline-none min-w-0 font-sans" />
                      <button type="button" onClick={() => removeFileRow(i)} className="p-3 text-zinc-400 hover:text-red-500 bg-white border border-zinc-200 transition-colors w-full sm:w-auto flex justify-center">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  {formData.files.length === 0 && <div className="text-xs font-bold uppercase tracking-widest text-zinc-400 text-center py-4 bg-zinc-50 border border-zinc-200">No files attached.</div>}
                </div>
              </div>

              <div className="pt-6 flex gap-4">
                {editingMsgId && (
                  <button type="button" onClick={() => { setEditingMsgId(null); setFormData({ title: '', speaker: '', date: '', youtubeUrl: '', files: [] })}} className="px-6 py-4 bg-white hover:bg-zinc-50 text-imago-charcoal border border-imago-charcoal font-sans font-bold uppercase tracking-widest text-xs transition-colors w-1/3 flex justify-center">
                    Cancel
                  </button>
                )}
                <button type="submit" className="px-6 py-4 bg-imago-charcoal hover:bg-black text-white font-sans font-bold uppercase tracking-widest text-xs transition-colors flex-1 flex justify-center">
                  {editingMsgId ? 'Update Message' : 'Add Message'}
                </button>
              </div>
            </div>
          </form>
        </div>
        
        <div className="col-span-2 space-y-4 sm:space-y-6 lg:order-first">
          {messages.map((m, i) => (
            <div key={m.id} className="bg-white border border-zinc-200 p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center transition-all hover:border-imago-charcoal relative">
              <div className="absolute top-0 right-0 p-3 flex gap-2">
                 <button onClick={() => startEdit(m)} className="text-zinc-400 hover:text-imago-charcoal transition-colors p-1"><Edit2 size={16} strokeWidth={2} /></button>
                 <button onClick={() => deleteMessage(m.id)} className="text-zinc-400 hover:text-red-500 transition-colors p-1"><Trash2 size={16} strokeWidth={2} /></button>
              </div>
              <div className="w-12 h-12 flex items-center justify-center font-sans font-bold text-imago-charcoal border border-imago-charcoal shrink-0">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="flex-1 w-full pr-16 sm:pr-0">
                <h4 className="text-xl font-serif font-bold text-imago-charcoal tracking-tight leading-tight mb-2">{m.title}</h4>
                <div className="flex flex-wrap gap-2 items-center text-[10px] font-sans font-bold uppercase tracking-widest text-zinc-500 mb-3">
                  <span className="border border-zinc-200 bg-white px-3 py-1">{m.speaker || 'No Speaker'}</span>
                  <span className="border border-zinc-200 bg-white px-3 py-1">{m.date || 'No Date'}</span>
                </div>
                {m.files.length > 0 && <div className="flex gap-2 flex-wrap text-[10px] font-sans font-bold uppercase tracking-widest text-imago-gold border border-imago-gold/20 bg-imago-gold/5 w-max px-3 py-1">{m.files.length} Attachments</div>}
              </div>
            </div>
          ))}

          {messages.length === 0 && <div className="text-center p-12 bg-zinc-50 border border-zinc-200 text-zinc-500 font-sans font-bold uppercase tracking-widest text-xs">No messages in this series yet.</div>}
        </div>

      </div>
    </div>
  )
}
