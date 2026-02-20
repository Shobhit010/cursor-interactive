
import React, { useEffect, useRef, useState } from 'react';
import { useCursor } from '../App';

const CustomCursor: React.FC = () => {
  const { type, label } = useCursor();
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Immediate position for main dot
      cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    const animate = () => {
      // Smooth interpolation (lerp) for the outer ring
      const lerp = 0.15;
      ringX += (mouseX - ringX) * lerp;
      ringY += (mouseY - ringY) * lerp;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    const frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(frameId);
    };
  }, []);

  // Determine styling based on type
  const getCursorStyles = () => {
    switch (type) {
      case 'pointer':
        return { dot: 'scale-0', ring: 'scale-[2.5] bg-white/10 border-white/40' };
      case 'text':
        return { dot: 'scale-y-150 scale-x-50 opacity-100', ring: 'scale-x-[0.2] scale-y-[1.5] opacity-0' };
      case 'image':
        return { dot: 'scale-0', ring: 'scale-[5] bg-white mix-blend-difference border-none' };
      case 'drag':
        return { dot: 'scale-100', ring: 'scale-[3] border-dashed border-white/50' };
      case 'explore':
        return { dot: 'scale-0', ring: 'scale-[4] bg-blue-500/20 border-blue-400' };
      case 'hidden':
        return { dot: 'opacity-0', ring: 'opacity-0' };
      default:
        return { dot: 'scale-100', ring: 'scale-100' };
    }
  };

  const styles = getCursorStyles();

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Outer Ring */}
      <div 
        ref={ringRef}
        className={`absolute top-0 left-0 w-8 h-8 -ml-4 -mt-4 border border-zinc-500 rounded-full transition-all duration-300 ease-out will-change-transform ${styles.ring} ${isMouseDown ? 'scale-75' : ''}`}
      />
      
      {/* Inner Dot */}
      <div 
        ref={cursorRef}
        className={`absolute top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-white rounded-full transition-all duration-200 ease-out will-change-transform ${styles.dot} ${isMouseDown ? 'scale-50' : ''}`}
      />

      {/* Context Label */}
      {label && (
        <div 
          className="absolute transition-opacity duration-300 pointer-events-none"
          style={{ 
            // Fixed duplicate property errors by removing redundant initializations.
            position: 'fixed',
            left: 0,
            top: 0,
            transform: `translate3d(${cursorRef.current?.getBoundingClientRect().left ?? 0}px, ${cursorRef.current?.getBoundingClientRect().top ?? 0}px, 0)`
          }}
        >
          <span className="ml-8 mt-8 inline-block px-3 py-1 bg-white text-zinc-950 text-[10px] font-bold tracking-widest uppercase rounded shadow-2xl">
            {label}
          </span>
        </div>
      )}
    </div>
  );
};

export default CustomCursor;
