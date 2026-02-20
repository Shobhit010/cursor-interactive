
import React, { useState, createContext, useContext, useCallback, useEffect } from 'react';
import { CursorType, CursorContextState } from './types';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Showcase from './components/Showcase';
import Manifesto from './components/Manifesto';
import Footer from './components/Footer';

export const CursorContext = createContext<CursorContextState | undefined>(undefined);

export const useCursor = () => {
  const context = useContext(CursorContext);
  if (!context) throw new Error('useCursor must be used within a CursorProvider');
  return context;
};

const App: React.FC = () => {
  const [cursorType, setCursorType] = useState<CursorType>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(hover: none)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const setType = useCallback((type: CursorType, label: string = '') => {
    setCursorType(type);
    setCursorLabel(label);
  }, []);

  return (
    <CursorContext.Provider value={{ type: cursorType, label: cursorLabel, setType }}>
      <div className="relative min-h-screen bg-zinc-950 text-zinc-50 selection:bg-blue-500/30">
        {!isMobile && <CustomCursor />}
        <Header />
        <main>
          <Hero />
          <Philosophy />
          <Showcase />
          <Manifesto />
        </main>
        <Footer />
      </div>
    </CursorContext.Provider>
  );
};

export default App;
