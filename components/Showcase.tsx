
import React from 'react';
import Interactive from './Interactive';

const projects = [
  { id: 1, title: 'Linear Dynamics', category: 'Product', img: 'https://picsum.photos/seed/cur1/800/600' },
  { id: 2, title: 'Spatial Reasoning', category: 'Editorial', img: 'https://picsum.photos/seed/cur2/800/600' },
  { id: 3, title: 'Aesthetic Inertia', category: 'Portfolio', img: 'https://picsum.photos/seed/cur3/800/600' },
  { id: 4, title: 'Tactile Motion', category: 'Marketing', img: 'https://picsum.photos/seed/cur4/800/600' },
];

const Showcase: React.FC = () => {
  return (
    <section className="py-32 px-12 md:px-24 bg-zinc-900/30">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-4xl font-bold mb-4 tracking-tight">The Gallery</h2>
          <p className="text-zinc-500 max-w-md">Every card below transforms the cursor into a lens, enhancing focus on visual details.</p>
        </div>
        <Interactive cursorType="explore" label="View All" className="text-zinc-400 border-b border-zinc-700 pb-1 text-sm tracking-widest uppercase">
          Archive
        </Interactive>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <Interactive 
            key={p.id}
            cursorType="image"
            label="View"
            className="group relative aspect-[4/3] bg-zinc-800 rounded-sm overflow-hidden"
          >
            <img 
              src={p.img} 
              alt={p.title}
              className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-60" />
            <div className="absolute bottom-8 left-8">
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 mb-1 block">
                {p.category}
              </span>
              <h4 className="text-2xl font-bold">{p.title}</h4>
            </div>
          </Interactive>
        ))}
      </div>
    </section>
  );
};

export default Showcase;
