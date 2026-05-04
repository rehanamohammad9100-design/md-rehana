import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Shield, Cpu, Activity } from 'lucide-react';
import { useSnake } from './hooks/useSnake';

export default function App() {
  const { score, highScore } = useSnake();

  return (
    <div className="h-screen bg-[#050505] text-[#00f2ff] font-mono overflow-hidden flex flex-col relative uppercase">
      {/* Background Ambient Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header Stat Bar */}
      <header className="h-16 border-b border-[#00f2ff]/20 bg-[#0a0a0a]/80 backdrop-blur-md flex items-center justify-between px-8 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 border-2 border-[#ff00ff] rotate-45 flex items-center justify-center shrink-0">
            <div className="w-4 h-4 bg-[#ff00ff] shadow-[0_0_10px_#ff00ff]"></div>
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-white">NEON<span className="text-[#00f2ff]">SYNTH</span> ARCADE</h1>
        </div>

        <div className="flex items-center gap-12">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-[#00f2ff]/60 tracking-widest">Score</span>
            <span className="text-2xl font-black leading-none">{score.toString().padStart(6, '0')}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-[#ff00ff]/60 tracking-widest">Best</span>
            <span className="text-2xl font-black leading-none text-white">{highScore.toString().padStart(6, '0')}</span>
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="flex-1 flex gap-6 p-6 items-center justify-center relative min-h-0">
        
        {/* Left Section: Audio & System */}
        <section className="w-64 h-full hidden lg:flex flex-col gap-4">
          <div className="flex-1 border border-[#00f2ff]/30 bg-black/40 p-4 rounded-sm overflow-hidden flex flex-col">
            <h2 className="text-[10px] tracking-[0.2em] mb-6 border-b border-[#00f2ff]/20 pb-2 flex items-center gap-2">
              <Terminal className="w-3 h-3" /> System Logs
            </h2>
            <div className="space-y-4 opacity-100 flex-1 overflow-y-auto pr-2">
              <div className="text-[10px] space-y-1">
                <p className="text-white/40 italic">Initializing core...</p>
                <p className="text-[#00f2ff]">Connection: SECURE</p>
                <p className="text-[#00f2ff]">Buffer: 100%</p>
              </div>
              <div className="space-y-2">
                {[1, 2, 4].map(i => (
                  <div key={i} className="group cursor-pointer">
                    <div className="text-white text-xs mb-1">DATA_STREAM_0{i}</div>
                    <div className="text-[#00f2ff]/50 text-[9px]">AI_GEN_V.1 // ARCADE_CORE</div>
                    <div className="w-full h-1 bg-[#00f2ff]/10 mt-2">
                      <div className={`h-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff] w-[${20 * i}%]`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="h-40">
             <MusicPlayer />
          </div>
        </section>

        {/* Center: Game Window */}
        <section className="flex-1 flex justify-center items-center h-full min-w-0">
          <div className="w-full max-w-[500px]">
            <SnakeGame />
          </div>
        </section>

        {/* Right Section: Status & Visualizer */}
        <section className="w-64 h-full hidden lg:flex flex-col gap-4">
          <div className="flex-1 border border-[#00f2ff]/30 bg-black/40 p-4 rounded-sm flex flex-col">
            <h2 className="text-[10px] tracking-[0.2em] mb-4 border-b border-[#00f2ff]/20 pb-2 flex items-center gap-2">
              <Activity className="w-3 h-3" /> Freq. Visualizer
            </h2>
            <div className="flex-1 flex items-end gap-1 px-1">
              {[40, 70, 90, 50, 85, 30, 60, 45, 75, 40].map((h, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [`${h}%`, `${Math.max(20, h - 20)}%`, `${h}%`] }}
                  transition={{ repeat: Infinity, duration: 1 + i * 0.1 }}
                  className={`w-full ${i > 5 ? 'bg-[#ff00ff]' : 'bg-[#00f2ff]'} ${i % 2 === 0 ? 'opacity-80' : 'opacity-40'}`}
                />
              ))}
            </div>
          </div>

          <div className="p-4 border border-[#ff00ff]/30 bg-black/40 rounded-sm">
            <h2 className="text-[10px] tracking-[0.2em] mb-4 text-[#ff00ff] border-b border-[#ff00ff]/20 pb-2 flex items-center gap-2">
               <Cpu className="w-3 h-3" /> IO Commands
            </h2>
            <div className="text-[10px] space-y-2 uppercase">
              <div className="flex justify-between font-bold"><span className="text-white/60">ARROWS</span> <span className="text-[#ff00ff]">NAVIGATION</span></div>
              <div className="flex justify-between"><span className="text-white/60">LATENCY</span> <span>12MS</span></div>
              <div className="flex justify-between"><span className="text-white/60">FPS</span> <span className="text-[#00f2ff]">60</span></div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer Status Bar */}
      <footer className="h-10 border-t border-[#00f2ff]/20 bg-black flex items-center justify-between px-8 text-[9px] tracking-widest text-[#00f2ff]/40 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3" /> ENCRYPTION: ACTIVE
          </div>
          <span>// NODE_ID: 7x289_ARCADE</span>
        </div>
        <div className="flex gap-6">
          <span className="text-[#ff00ff] animate-pulse">PLAYER_01: ONLINE</span>
          <span>SYSTEM_BUFFER: 100%</span>
        </div>
      </footer>
    </div>
  );
}
