import Navbar from '@/components/Navbar';
import Visualizer from '@/components/Visualizer';
import CallForm from '@/components/CallForm';

export default function Home() {
  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden bg-zinc-50 text-zinc-900 selection:bg-zinc-200 selection:text-zinc-900 p-4 sm:p-6 md:p-8 gap-4 sm:gap-6 md:gap-8">
      
      <header className="w-full max-w-5xl mx-auto shrink-0">
        <Navbar />
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto flex min-h-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Central Card */}
        <div className="w-full h-full flex flex-col md:flex-row bg-white rounded-2xl border border-zinc-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-y-auto md:overflow-hidden">
          <Visualizer />
          <CallForm />
        </div>

      </main>
    </div>
  );
}
