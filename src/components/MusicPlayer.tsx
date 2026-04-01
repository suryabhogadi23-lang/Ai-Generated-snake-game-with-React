import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc3 } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'DATA.STREAM_01', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'CORRUPT.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'NULL_POINTER.MP3', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    skipForward();
  };

  return (
    <div className="flex items-center justify-between bg-black border-4 border-[#ff00ff] p-4 w-full max-w-4xl mx-auto screen-tear" style={{ animationDelay: '3.2s' }}>
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-16 h-16 bg-[#00ffff] flex items-center justify-center border-2 border-black">
          <Disc3 className={`text-black w-10 h-10 ${isPlaying ? 'animate-spin' : ''}`} />
        </div>
        <div className="overflow-hidden flex flex-col">
          <span className="text-lg text-[#ff00ff] tracking-widest">AUDIO.STREAM //</span>
          <span className="text-3xl font-bold truncate text-[#00ffff]">
            {currentTrack.title}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 w-1/3">
        <button onClick={skipBack} className="text-[#ff00ff] hover:text-[#00ffff] hover:scale-110 transition-transform">
          <SkipBack className="w-10 h-10" />
        </button>
        <button 
          onClick={togglePlay} 
          className="w-20 h-20 bg-[#00ffff] flex items-center justify-center border-4 border-black outline outline-2 outline-[#00ffff] text-black hover:bg-[#ff00ff] hover:outline-[#ff00ff] transition-colors"
        >
          {isPlaying ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-1" />}
        </button>
        <button onClick={skipForward} className="text-[#ff00ff] hover:text-[#00ffff] hover:scale-110 transition-transform">
          <SkipForward className="w-10 h-10" />
        </button>
      </div>

      <div className="flex items-center justify-end gap-3 w-1/3">
        <button onClick={() => setIsMuted(!isMuted)} className="text-[#00ffff] hover:text-[#ff00ff]">
          {isMuted || volume === 0 ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            setIsMuted(false);
          }}
          className="w-32 h-3 bg-black border-2 border-[#ff00ff] appearance-none cursor-pointer accent-[#00ffff]"
        />
      </div>
    </div>
  );
}
