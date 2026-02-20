
import React from 'react';
import Interactive from './Interactive';

const Manifesto: React.FC = () => {
  return (
    <section className="py-48 px-12 md:px-24 bg-white text-zinc-950">
      <div className="max-w-4xl mx-auto text-center">
        <span className="inline-block px-4 py-1 border border-zinc-200 rounded-full text-[10px] font-bold tracking-widest uppercase mb-12">
          The Manifesto
        </span>
        
        <Interactive cursorType="text" label="Deep Read" className="text-4xl md:text-6xl font-serif italic leading-tight text-zinc-900 tracking-tight">
          "We believe the cursor is not a ghost in the machine, but the hand of the user. It should feel, resist, and react. Interaction is the bridge between silent software and human intuition."
        </Interactive>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 text-left text-zinc-600 font-light leading-relaxed">
          <p>
            Standard pointers are binary. Hover or No Hover. We advocate for a continuous spectrum of states—gradient interactions that build trust through micro-feedback.
          </p>
          <p>
            When the UI remains static, the user feels like a spectator. When the cursor reacts, they feel like an architect. This is the difference between a tool and a toy.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
