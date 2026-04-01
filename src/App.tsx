import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0a0a0a] text-[#00ffff] overflow-hidden relative font-['VT323']">
      <div className="noise" />
      <div className="scanlines" />

      {/* Header */}
      <header className="w-full p-4 flex items-center justify-between z-10 border-b-4 border-[#ff00ff] bg-black">
        <div className="flex items-center gap-4 screen-tear">
          <Terminal className="w-10 h-10 text-[#00ffff]" />
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold tracking-widest text-[#ff00ff] drop-shadow-[2px_2px_0_#00ffff]">
              SYS.OP // SNAKE.EXE
            </h1>
            <span className="text-lg text-[#00ffff]">STATUS: ONLINE // AWAITING INPUT</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 bg-black px-4 py-2 border-2 border-[#00ffff] screen-tear" style={{ animationDelay: '1.5s' }}>
          <span className="text-2xl text-[#ff00ff]">DATA.YIELD:</span>
          <span className="text-4xl font-bold text-[#00ffff]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 z-10">
        <div className="mb-4 text-center screen-tear" style={{ animationDelay: '0.7s' }}>
          <p className="text-[#ff00ff] text-2xl tracking-widest">
            [W,A,S,D] OR [ARROWS] TO OVERRIDE
          </p>
          <p className="text-[#00ffff] text-xl tracking-wider mt-1">
            [SPACE] TO HALT PROCESS
          </p>
        </div>
        
        <SnakeGame onScoreChange={setScore} />
      </main>

      {/* Footer / Music Player */}
      <footer className="w-full p-4 z-10 mt-auto border-t-4 border-[#00ffff] bg-black">
        <MusicPlayer />
      </footer>
    </div>
  );
}
