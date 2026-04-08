import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { AppDataProvider } from './context/AppDataContext'
import { AnimatePresence } from 'framer-motion'
import HomePage from './pages/HomePage'
import SeriesPage from './pages/SeriesPage'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminSeriesEdit from './pages/admin/AdminSeriesEdit'
import { Layers } from 'lucide-react'

function AnimatedRoutes() {
  const location = useLocation()
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/series/:id" element={<SeriesPage />} />
        
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/series/:id" element={<AdminSeriesEdit />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <AppDataProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 flex flex-col selection:bg-black selection:text-white overflow-x-hidden">
          <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-zinc-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-imago-charcoal hover:opacity-80 transition-opacity flex items-center gap-2">
                <span>Imago<span className="font-sans font-normal text-imago-gold ml-1 text-lg">Sermons</span></span>
              </Link>
              
              <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide uppercase text-imago-charcoal/80">
                <Link to="/" className="hover:text-imago-gold transition-colors">Home</Link>
                <Link to="/" className="hover:text-imago-gold transition-colors">Series</Link>
                <Link to="/" className="hover:text-imago-gold transition-colors">About</Link>
              </nav>

              <Link to="/admin" className="text-imago-charcoal/40 hover:text-imago-charcoal transition-colors" title="Admin">
                <Layers size={20} strokeWidth={2} />
              </Link>
            </div>
          </header>

          <main className="w-full flex-1 pt-16">
            <AnimatedRoutes />
          </main>
        </div>
      </BrowserRouter>
    </AppDataProvider>
  )
}

export default App
