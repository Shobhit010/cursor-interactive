
import React from 'react';
import Interactive from './Interactive';

const Philosophy: React.FC = () => {
  const principles = [
    {
      id: '01',
      title: 'Semantic Feedback',
      description: 'The cursor morphs to reflect the underlying data. It becomes the content it hovers over.',
      type: 'text' as const,
      label: 'Read'
    },
    {
      id: '02',
      title: 'Intent Detection',
      description: 'Predictive expansion and magnetic pull guide users toward high-value actions without friction.',
      type: 'pointer' as const,
      label: 'Feel'
    },
    {
      id: '03',
      title: 'Silent Guidance',
      description: 'Instructional labels appear only when needed, replacing intrusive tooltips and onboarding modals.',
      type: 'explore' as const,
      label: 'Discover'
    }
  ];

  return (
    <section className="py-32 px-12 md:px-24 bg-zinc-950">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
        {principles.map((p) => (
          <Interactive 
            key={p.id}
            cursorType={p.type}
            label={p.label}
            className="group relative"
          >
            <div className="text-zinc-800 text-6xl font-bold mb-6 font-mono opacity-50 group-hover:opacity-100 transition-opacity">
              {p.id}
            </div>
            <h3 className="text-2xl font-bold mb-4">{p.title}</h3>
            <p className="text-zinc-400 font-light leading-relaxed">
              {p.description}
            </p>
            <div className="mt-8 h-[1px] bg-zinc-800 group-hover:bg-zinc-500 transition-colors duration-500" />
          </Interactive>
        ))}
      </div>
    </section>
  );
};

export default Philosophy;
