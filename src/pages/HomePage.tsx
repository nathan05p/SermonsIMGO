import { motion } from 'framer-motion'
import { useAppData } from '../context/AppDataContext'
import SeriesCard from '../components/SeriesCard'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, staggerChildren: 0.1 } },
  exit: { opacity: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const } }
}

const revealUp = {
  initial: { opacity: 0, y: 60, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const } }
}

export default function HomePage() {
  const { series } = useAppData()

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full origin-top"
    >
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center bg-zinc-900 overflow-hidden"
      >
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074&auto=format&fit=crop" 
          alt="Nature Landscape" 
          className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-overlay origin-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16 overflow-hidden">
          <motion.div variants={revealUp}>
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-serif font-black text-white tracking-tighter mb-6 drop-shadow-lg leading-tight uppercase">
              Sermons
            </h1>
          </motion.div>
          <motion.div variants={{ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 } } }}>
            <p className="text-lg sm:text-xl text-white/90 font-sans font-light max-w-2xl mx-auto text-balance drop-shadow-md">
              A curated collection of profound teachings. Discover messages that challenge and inspire.
            </p>
          </motion.div>
        </div>

        {/* Filter Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="absolute bottom-0 inset-x-0 bg-white border-t border-imago-charcoal md:mx-auto md:max-w-5xl flex flex-wrap divide-x divide-zinc-200"
        >
          <div className="px-6 py-4 flex-1 min-w-[120px]">
            <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-zinc-500 mb-1">Category</div>
            <div className="text-sm font-serif italic text-imago-charcoal">Life, Truth, Faith</div>
          </div>
          <div className="px-6 py-4 flex-1 min-w-[120px]">
            <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-zinc-500 mb-1">Speaker</div>
            <div className="text-sm font-serif italic text-imago-charcoal">Any Speaker</div>
          </div>
          <div className="px-6 py-4 flex-1 min-w-[120px]">
            <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-zinc-500 mb-1">Duration</div>
            <div className="text-sm font-serif italic text-imago-charcoal">Anytime</div>
          </div>
          <button className="px-8 py-4 bg-imago-charcoal hover:bg-black text-white font-sans font-bold text-sm transition-colors uppercase tracking-widest">
            Search
          </button>
        </motion.div>
      </motion.div>

      {/* Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-6 text-xs font-sans font-bold tracking-widest uppercase text-imago-gold mb-8">
            <span className="flex items-center gap-2">We are Imago</span>
            <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
            <span className="flex items-center gap-2">Curated Content</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-imago-charcoal tracking-tight leading-tight text-balance">
            A Sanctuary for <br/>
            <span className="italic text-imago-gold">Deep Thought</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="md:col-span-1 flex flex-col justify-between p-10 bg-zinc-50 border border-zinc-200 aspect-[4/5] sm:aspect-square md:aspect-[4/5]"
          >
             <div>
               <div className="inline-flex items-center px-4 py-1 border border-imago-charcoal text-imago-charcoal text-[10px] font-sans font-bold uppercase tracking-widest mb-8">
                 01 Vision
               </div>
               <h3 className="text-4xl font-serif font-bold tracking-tight text-imago-charcoal mb-6 leading-tight">
                 Beyond standard <br/><span className="italic">sermons.</span>
               </h3>
               <p className="text-zinc-600 font-sans font-light leading-relaxed">
                 We select and archive only the most impactful messages, structured thoughtfully for your spiritual journey.
               </p>
             </div>
             
             <button className="bg-white border border-imago-charcoal text-imago-charcoal hover:bg-imago-charcoal hover:text-white font-sans font-bold py-4 px-6 w-full transition-colors uppercase tracking-widest text-xs mt-8">
               Explore Collection
             </button>
          </motion.div>

          {series.map((s, index) => (
            <motion.div 
              key={s.id} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 * (index + 2) }}
            >
              <SeriesCard series={s} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
