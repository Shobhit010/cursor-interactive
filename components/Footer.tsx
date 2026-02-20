
import React from 'react';
import Interactive from './Interactive';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 py-32 px-12 md:px-24 border-t border-zinc-900">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-24">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter max-w-xl">
          Build for the <br /> <span className="text-zinc-600">Intelligent Web.</span>
        </h2>
        
        <Interactive 
          cursorType="explore" 
          label="Let's Build"
          className="mt-8 md:mt-0 flex items-center justify-center w-48 h-48 border border-zinc-800 rounded-full hover:bg-white hover:text-zinc-950 transition-all duration-500 font-bold uppercase tracking-widest text-xs"
        >
          Start Project
        </Interactive>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-8 text-zinc-500 text-xs tracking-widest uppercase">
        <div className="flex gap-12">
          <Interactive cursorType="pointer" label="Twitter">X / Twitter</Interactive>
          <Interactive cursorType="pointer" label="Github">Github</Interactive>
          <Interactive cursorType="pointer" label="Dribbble">Dribbble</Interactive>
        </div>
        
        <p className="font-mono">
          &copy; {new Date().getFullYear()} Cursor-Interactive. Minimalist. Performance-First.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
