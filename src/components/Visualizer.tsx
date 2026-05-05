const tags = ['Inbound Sales', 'Support', 'Qualification', 'Scheduling', 'Surveys'];

export default function Visualizer() {
  return (
    <div className="hidden md:flex flex-1 relative bg-zinc-50 border-r border-zinc-200 items-center justify-center p-10 overflow-hidden bg-grid-pattern">
      {/* 3D Liquid Orb Element */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex items-center justify-center w-64 h-64">
          
          {/* Soft outer glow */}
          <div className="absolute w-48 h-48 rounded-full bg-zinc-400/20 blur-2xl"></div>

          {/* Wavy outer rings (Morphing) */}
          <div className="absolute w-56 h-56 liquid-orb-ring-1 z-0"></div>
          <div className="absolute w-64 h-64 liquid-orb-ring-2 z-0"></div>
          
          {/* Solid 3D Core */}
          <div className="relative w-40 h-40 rounded-full liquid-orb-core z-10 flex items-center justify-center">
             {/* Subtle reflection on the core */}
             <div className="absolute top-4 left-6 w-12 h-6 bg-white/10 rounded-full blur-[2px] rotate-[-30deg]"></div>
          </div>
          
        </div>
      </div>
      
      {/* Floating Tags */}
      <div className="absolute bottom-8 w-full px-8 flex flex-wrap justify-center gap-2 z-20">
        {tags.map((tag) => (
          <span 
            key={tag} 
            className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-md text-[13px] font-medium text-zinc-600 border border-zinc-200 shadow-sm transition-all hover:-translate-y-0.5 cursor-default"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
