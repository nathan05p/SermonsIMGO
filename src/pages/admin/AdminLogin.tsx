import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppData } from '../../context/AppDataContext'
import { Lock } from 'lucide-react'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAppData()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (login(password)) {
      navigate('/admin')
    } else {
      setError('Incorrect password')
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in w-full px-4">
      <div className="bg-white p-8 sm:p-12 w-full max-w-md border border-imago-charcoal">
        <div className="flex justify-center mb-8 text-imago-charcoal">
          <div className="p-4 border border-imago-charcoal">
            <Lock size={32} strokeWidth={1.5} />
          </div>
        </div>
        <h2 className="text-4xl font-serif font-bold text-center text-imago-charcoal mb-8 tracking-tight">Admin<br/>Authentication</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-sans font-bold uppercase tracking-widest text-zinc-500 mb-2">Password</label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-zinc-200 px-4 py-3 text-imago-charcoal focus:border-imago-charcoal transition-all outline-none font-sans"
              placeholder="Enter password..."
            />
          </div>
          
          {error && <p className="text-red-500 text-xs font-bold uppercase tracking-widest mt-2">{error}</p>}
          
          <button 
            type="submit"
            className="w-full bg-imago-charcoal hover:bg-black text-white font-sans font-bold uppercase tracking-widest text-xs py-4 transition-colors mt-6"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  )
}
