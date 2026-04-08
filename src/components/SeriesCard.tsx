import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Series } from '../types'

interface SeriesCardProps {
  series: Series
}

export default function SeriesCard({ series }: SeriesCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="block w-full h-full"
    >
      <Link 
        to={`/series/${series.id}`}
        className="group block w-full h-full outline-none"
      >
        <motion.div 
          layoutId={`series-cover-${series.id}`}
          className="relative aspect-[4/5] sm:aspect-square md:aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] group-hover:shadow-[0_20px_50px_rgb(0,0,0,0.12)] transition-shadow duration-700"
        >
          <motion.img 
            layoutId={`series-img-${series.id}`}
            src={series.thumbnail} 
            alt={series.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80"></div>
          
          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between overflow-hidden">
            <div className="flex-1 pr-4">
              <motion.h3 
                layoutId={`series-title-${series.id}`}
                className="text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight drop-shadow-md origin-left"
              >
                {series.title}
              </motion.h3>
              <motion.p className="text-white/80 text-sm font-medium">
                {series.messageCount} messages
              </motion.p>
            </div>
            
            <div className="w-12 h-12 flex-shrink-0 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 transform transition-transform duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-black">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
