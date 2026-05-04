import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSnake } from '../hooks/useSnake';
import { Play, RefreshCcw } from 'lucide-react';

export const SnakeGame: React.FC = () => {
  const { snake, food, gameState, score, resetGame, setGameState, GRID_SIZE } = useSnake();

  return (
    <div className="relative flex flex-col items-center w-full">
      {/* Game Window container */}
      <div 
        className="relative aspect-square border-4 border-[#00f2ff]/10 p-1 bg-[#0a0a0a] shadow-[0_0_50px_rgba(0,0,0,1)] w-full"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-grid-dots"></div>
        
        <div 
          className="w-full h-full border border-[#00f2ff]/40 relative grid"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
            backgroundColor: '#050505'
          }}
        >
          {/* Food */}
          <motion.div
            layoutId="food"
            className="rounded-full bg-[#ff00ff] m-[15%] shadow-[0_0_15px_#ff00ff]"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1,
            }}
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          />

          {/* Snake */}
          {snake.map((segment, i) => (
            <motion.div
              key={`${segment.x}-${segment.y}-${i}`}
              className={`z-10 ${i === 0 ? 'bg-[#00f2ff] shadow-[0_0_10px_#00f2ff]' : 'bg-[#00f2ff]'}`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
                opacity: i === 0 ? 1 : Math.max(0.2, 0.8 - i * 0.05)
              }}
              initial={false}
              animate={{ scale: 1 }}
            />
          ))}

          {/* HUD Overlay Elements */}
          <div className="absolute top-2 left-2 text-[8px] bg-black/80 px-2 py-1 border border-[#00f2ff]/20 text-[#00f2ff] font-bold tracking-tighter">
            SYSTEM: ACTIVE
          </div>
          <div className="absolute bottom-2 right-2 text-[8px] bg-black/80 px-2 py-1 border border-[#ff00ff]/20 text-[#ff00ff] font-bold tracking-tighter">
            FPS: 60
          </div>

          {/* Game State Overlays */}
          <AnimatePresence>
            {gameState === 'START' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm z-30"
              >
                <div className="text-white text-4xl font-black mb-8 border-l-4 border-[#00f2ff] pl-4 tracking-tighter">
                  NEON<span className="text-[#00f2ff]">ARCADE</span>
                </div>
                <button 
                  onClick={() => setGameState('PLAYING')}
                  className="flex items-center gap-2 border-2 border-[#00f2ff] text-[#00f2ff] px-10 py-4 font-black hover:bg-[#00f2ff] hover:text-black transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)]"
                >
                  <Play className="w-5 h-5 fill-current" /> EXECUTE INIT
                </button>
              </motion.div>
            )}

            {gameState === 'GAMEOVER' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 z-40"
              >
                <h3 className="text-[#ff00ff] text-2xl font-black mb-4 tracking-tighter italic">FATAL_ERROR: CRASH</h3>
                <div className="text-white/40 text-[10px] mb-8 font-bold">SCORE_LOG: {score}</div>
                <button 
                  onClick={resetGame}
                  className="flex items-center gap-2 border-2 border-[#ff00ff] text-[#ff00ff] px-8 py-3 font-black hover:bg-[#ff00ff] hover:text-black transition-all shadow-[0_0_20px_rgba(255,0,255,0.3)]"
                >
                  <RefreshCcw className="w-5 h-5" /> REBOOT_SYSTEM
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
