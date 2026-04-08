import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Series } from '../types';
import { mockSeries } from '../data/mockData';

interface AppDataContextType {
  series: Series[];
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  addSeries: (newSeries: Series) => void;
  updateSeries: (updatedSeries: Series) => void;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [series, setSeries] = useState<Series[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Load from local storage
    const stored = localStorage.getItem('sermonsData');
    if (stored) {
      setSeries(JSON.parse(stored));
    } else {
      setSeries(mockSeries);
      localStorage.setItem('sermonsData', JSON.stringify(mockSeries));
    }

    const auth = localStorage.getItem('isAdminAuthenticated');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = (password: string) => {
    if (password === 'admin') {
      setIsAuthenticated(true);
      localStorage.setItem('isAdminAuthenticated', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAdminAuthenticated');
  };

  const addSeries = (newSeries: Series) => {
    const updated = [newSeries, ...series];
    setSeries(updated);
    localStorage.setItem('sermonsData', JSON.stringify(updated));
  };

  const updateSeries = (updatedSeries: Series) => {
    const updated = series.map(s => s.id === updatedSeries.id ? updatedSeries : s);
    setSeries(updated);
    localStorage.setItem('sermonsData', JSON.stringify(updated));
  };

  return (
    <AppDataContext.Provider value={{ series, isAuthenticated, login, logout, addSeries, updateSeries }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
}
