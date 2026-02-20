
import React from 'react';
import Interactive from './Interactive';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col justify-center px-12 md:px-24 overflow-hidden border-b border-zinc-900">
      <div className="max-w-5xl">
        <h1 className="text-6xl md:text-9xl font-bold tracking-tight mb-8 leading-[0.9]">
          The Cursor is the <br />
          <span className="text-zinc-500 italic">First Impression.</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-zinc-400 max-w-2xl font-light leading-relaxed mb-12">
          Moving beyond the pointer. Discover a digital surface where every movement 
          provides semantic feedback, guiding intent through subtle intelligence.
        </p>

        <div className="flex gap-6 items-center">
          <Interactive 
            cursorType="explore" 
            label="Begin"
            className="group flex items-center gap-4 bg-zinc-50 text-zinc-950 px-8 py-4 rounded-sm font-semibold text-lg hover:bg-zinc-200 transition-all active:scale-95"
          >
            Explore Experience
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Interactive>

          <Interactive 
            cursorType="text" 
            label="Why?"
            className="text-zinc-500 hover:text-zinc-300 font-medium"
          >
            Read Philosophy
          </Interactive>
        </div>
      </div>

      {/* Visual background element that reacts to scroll/hover */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 bg-gradient-to-l from-zinc-900/50 to-transparent blur-3xl -z-10 pointer-events-none" />
      
      <div className="absolute bottom-12 left-12 flex flex-col gap-1">
          <div className="text-[10px] uppercase tracking-widest text-zinc-600">Status</div>
          <div className="text-xs font-mono text-zinc-400">Interaction Ready—60FPS</div>
      </div>
    </section>
  );
};

export default Hero;
