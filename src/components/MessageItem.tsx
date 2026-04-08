import { Message } from '../types'
import { Play } from 'lucide-react'

interface MessageItemProps {
  message: Message
  index: number
  isActive: boolean
  onClick: () => void
}

export default function MessageItem({ message, index, isActive, onClick }: MessageItemProps) {
  return (
    <button 
      onClick={onClick}
      className={`w-full text-left group relative outline-none flex gap-4 p-3 sm:p-4 border-b transition-all duration-300 ${
        isActive 
          ? 'bg-imago-charcoal text-white border-imago-charcoal' 
          : 'bg-white hover:bg-zinc-50 text-imago-charcoal border-zinc-200'
      }`}
    >
      <div className="relative shrink-0 w-24 h-24 sm:w-[100px] sm:h-[100px] overflow-hidden bg-black isolation-isolate shadow-sm">
        <img 
          src={message.youtubeUrl ? `https://img.youtube.com/vi/${message.youtubeUrl.split('embed/')[1]?.split('?')[0]}/maxresdefault.jpg` : 'https://placehold.co/400x300/18181b/white?text=No+Thumb'} 
          alt={message.title}
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/18181b/white?text=Clip'
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-colors ${
            isActive ? 'bg-white text-black' : 'bg-white/20 text-white group-hover:bg-white group-hover:text-black'
          }`}>
            <Play size={16} className={isActive ? 'ml-1 text-black' : 'ml-1 text-white group-hover:text-black'} strokeWidth={3} />
          </div>
        </div>
        <div className="absolute top-2 left-2 px-2 py-1 bg-white text-[10px] font-sans font-bold text-imago-charcoal border border-imago-charcoal uppercase">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      <div className="flex-1 py-1.5 flex flex-col justify-center min-w-0 pr-2">
        <h4 className={`text-base sm:text-lg font-serif font-bold mb-1.5 line-clamp-2 leading-snug tracking-tight ${isActive ? 'text-white' : 'text-imago-charcoal group-hover:text-black'}`}>
          {message.title}
        </h4>
        <div className={`text-[10px] sm:text-xs font-sans font-bold uppercase tracking-widest mb-2 ${isActive ? 'text-imago-gold' : 'text-zinc-500'}`}>
          {message.date}
        </div>
        <div className={`text-sm tracking-wide truncate font-sans font-medium ${isActive ? 'text-zinc-300' : 'text-zinc-600'}`}>
          {message.speaker}
        </div>
      </div>
    </button>
  )
}
