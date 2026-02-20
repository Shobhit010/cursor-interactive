
import React from 'react';
import Interactive from './Interactive';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-6 mix-blend-difference">
      <Interactive cursorType="pointer" label="Home" className="text-xl font-bold tracking-tighter">
        C—I.
      </Interactive>
      
      <nav className="flex gap-8">
        {['Philosophy', 'Showcase', 'Manifesto'].map((item) => (
          <Interactive 
            key={item} 
            cursorType="pointer" 
            label={item}
            className="text-xs font-medium uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
          >
            {item}
          </Interactive>
        ))}
      </nav>

      <Interactive 
        cursorType="explore" 
        label="Let's Talk"
        className="px-6 py-2 border border-zinc-700 rounded-full text-xs font-medium tracking-widest uppercase bg-transparent"
      >
        Contact
      </Interactive>
    </header>
  );
};

export default Header;
