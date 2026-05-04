import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';
import { motion } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Voyager',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop',
    duration: 380,
  },
  {
    id: '2',
    title: 'Glitch Horizon',
    artist: 'Synth Mind',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop',
    duration: 420,
  },
  {
    id: '3',
    title: 'Cyber Jungle',
    artist: 'Neural Beat',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop',
    duration: 345,
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="flex flex-col gap-4 h-full uppercase">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onEnded={handleNext}
      />
      
      {/* Current Frequency Panel */}
      <div className="p-4 border border-[#00f2ff]/30 bg-black/40 rounded-sm flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-[9px] tracking-[0.2em] mb-4 border-b border-[#00f2ff]/20 pb-2">Current Stream</h2>
          <div className="flex flex-col gap-4">
             <motion.div 
               key={currentTrack.id}
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="group"
             >
                <div className="text-white text-xs mb-1 font-bold">{currentTrack.title}</div>
                <div className="text-[#00f2ff]/50 text-[9px] mb-2">{currentTrack.artist} // CORE_OS</div>
                <div className="w-full h-1 bg-[#00f2ff]/10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff]"
                  />
                </div>
             </motion.div>
             
             {DUMMY_TRACKS.filter((_, i) => i !== currentTrackIndex).map((track, i) => (
                <div key={track.id} className="opacity-30">
                  <div className="text-white text-[10px] mb-0.5 italic">{track.title}</div>
                  <div className="text-white/50 text-[8px]">{track.artist} // UPCOMING</div>
                </div>
             ))}
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="h-20 border border-[#ff00ff]/30 bg-black/40 p-3 flex flex-col justify-between rounded-sm shrink-0">
        <div className="flex justify-around items-center">
          <button onClick={handlePrev} className="hover:text-white text-[#ff00ff] transition-colors">
            <SkipBack className="w-4 h-4 fill-current" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-10 h-10 rounded-full border-2 border-[#00f2ff] flex items-center justify-center text-[#00f2ff] shadow-[0_0_15px_rgba(0,242,255,0.3)] hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-0.5 fill-current" />}
          </button>
          <button onClick={handleNext} className="hover:text-white text-[#ff00ff] transition-colors">
            <SkipForward className="w-4 h-4 fill-current" />
          </button>
        </div>
        <div className="text-[7px] text-center text-white/40 tracking-[0.3em] font-bold">MASTER_IO_V2.9</div>
      </div>
    </div>
  );
};
