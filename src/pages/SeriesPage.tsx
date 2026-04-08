import { useParams, Link } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAppData } from '../context/AppDataContext'
import VideoPlayer from '../components/VideoPlayer'
import MessageItem from '../components/MessageItem'
import { Message, AttachedFile } from '../types'
import { ArrowLeft, Play, FileText, Download } from 'lucide-react'

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, staggerChildren: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
}

const revealUp = {
  initial: { opacity: 0, y: 40, filter: 'blur(5px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
}

export default function SeriesPage() {
  const { id } = useParams<{ id: string }>()
  const { series } = useAppData()
  
  const currentSeries = series.find(s => s.id === id)
  const [activeMessage, setActiveMessage] = useState<Message | null>(null)
  
  const playerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (currentSeries && currentSeries.messages.length > 0 && !activeMessage) {
      setActiveMessage(currentSeries.messages[0])
    }
  }, [currentSeries])

  if (!currentSeries) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-serif font-bold text-imago-charcoal">Series Not Found</h2>
        <Link to="/" className="text-imago-gold hover:underline mt-4 font-sans uppercase tracking-widest text-xs font-bold">Back Home</Link>
      </div>
    )
  }

  const handleMessageSelect = (msg: Message) => {
    setActiveMessage(msg)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.div 
      variants={pageTransition} 
      initial="initial" 
      animate="animate" 
      exit="exit" 
      className="pb-24"
    >
      {/* Mini Breadcrumb Nav */}
      <motion.div variants={revealUp} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-imago-charcoal transition-colors">
          <ArrowLeft size={16} /> Back to Collection
        </Link>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mt-4">
          
          {/* Left Column: Player & Active Info */}
          <div className="flex-1 w-full flex flex-col gap-8">
            <motion.div 
              layoutId={`series-cover-${currentSeries.id}`}
              ref={playerRef} 
              className="w-full bg-black rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgb(0,0,0,0.12)] aspect-video ring-1 ring-zinc-900/5 relative"
            >
              {activeMessage?.youtubeUrl ? (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.5, duration: 1 }}
                  className="w-full h-full"
                >
                  <VideoPlayer url={activeMessage.youtubeUrl} title={activeMessage.title} />
                </motion.div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-zinc-500 bg-zinc-100">
                  <Play size={48} className="mb-4 opacity-50" />
                  <p className="font-semibold text-sm uppercase tracking-wider">Select a message to view clip</p>
                </div>
              )}
            </motion.div>

            {/* Active Message Info */}
            <motion.div 
              variants={revealUp}
              className="bg-white p-6 sm:p-10 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
               <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-imago-gold mb-4">
                 Now Playing • {currentSeries.title}
               </div>

               <div className="overflow-hidden">
                 <motion.h1 
                   layoutId={`series-title-${currentSeries.id}`}
                   className="text-4xl sm:text-5xl md:text-6xl font-serif font-black text-imago-charcoal tracking-tight leading-tight mb-8 origin-left"
                 >
                   {activeMessage ? activeMessage.title : currentSeries.title}
                 </motion.h1>
               </div>
               
               {activeMessage && (
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                   className="flex flex-wrap gap-3 sm:gap-4 text-sm font-medium text-zinc-500 mb-10 pb-10 border-b border-zinc-100"
                 >
                   <div className="flex items-center gap-2 text-imago-charcoal font-sans uppercase tracking-widest text-xs font-bold">
                     <span className="w-1.5 h-1.5 bg-imago-gold"></span> {activeMessage.speaker || 'Unknown'}
                   </div>
                   <div className="flex items-center gap-2 text-imago-charcoal font-sans uppercase tracking-widest text-xs font-bold">
                     <span className="w-1.5 h-1.5 bg-imago-gold"></span> {activeMessage.date || 'TBA'}
                   </div>
                 </motion.div>
               )}

               {/* Attachments Section */}
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                 {activeMessage?.files && activeMessage.files.length > 0 ? (
                   <div>
                     <h3 className="text-lg font-bold text-zinc-900 mb-6 flex items-center gap-2">
                       <FileText size={20} className="text-zinc-400" />
                       Sermon Resources
                     </h3>
                     <div className="grid sm:grid-cols-2 gap-4">
                       {activeMessage.files.map((file: AttachedFile, idx: number) => (
                         <a 
                           key={idx} 
                           href={file.url} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="group flex flex-col justify-between items-start gap-4 p-6 bg-white border border-imago-charcoal hover:bg-imago-charcoal hover:text-white transition-all duration-300"
                         >
                           <span className="font-bold text-inherit text-base font-serif">{file.name}</span>
                           <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-imago-gold group-hover:text-white">
                             <Download size={14} strokeWidth={3} /> Download
                           </span>
                         </a>
                       ))}
                     </div>
                   </div>
                 ) : (
                   <p className="text-sm font-medium text-zinc-500 italic px-4 py-3 bg-zinc-50 rounded-2xl border border-zinc-100 max-w-sm">No resources attached for this message.</p>
                 )}
               </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Series Playlist */}
          <motion.div variants={revealUp} className="w-full lg:w-[400px] xl:w-[450px] shrink-0">
             <div className="sticky top-24">
               <div className="bg-white p-6 sm:p-8 border border-zinc-200">
                 <h2 className="text-xl font-serif font-bold text-imago-charcoal mb-8 tracking-wide uppercase border-b border-zinc-100 pb-4 text-center">In This Series</h2>
                 <div className="space-y-3">
                   {currentSeries.messages.map((msg, idx) => (
                     <motion.div
                       key={msg.id}
                       initial={{ opacity: 0, x: 20 }}
                       animate={{ opacity: 1, x: 0 }}
                       transition={{ delay: 0.3 + (idx * 0.1), duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                     >
                       <MessageItem 
                         message={msg} 
                         index={idx}
                         isActive={activeMessage?.id === msg.id}
                         onClick={() => handleMessageSelect(msg)}
                       />
                     </motion.div>
                   ))}
                   {currentSeries.messages.length === 0 && (
                     <div className="text-center p-8 bg-zinc-50 text-zinc-500 text-xs uppercase tracking-widest font-bold">
                       No messages in this series.
                     </div>
                   )}
                 </div>
               </div>
             </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
