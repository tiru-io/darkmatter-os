import { useState, useEffect } from 'react';

interface BootSequenceProps {
  fadeOut: boolean;
}

const bootMessages = [
  'INITIALIZING DARKMATTER OS v3.7.2...',
  'LOADING QUANTUM KERNEL...',
  'MOUNTING VIRTUAL FILE SYSTEM...',
  'STARTING NEURAL NETWORK INTERFACE...',
  'ESTABLISHING SECURE CONNECTIONS...',
  'LOADING ENCRYPTION MODULES...',
  'INITIALIZING AI CORE SYSTEMS...',
  'CALIBRATING HOLOGRAPHIC DISPLAY...',
  'SCANNING FOR THREATS...',
  'SYSTEM READY - WELCOME BACK, OPERATOR',
];

export default function BootSequence({ fadeOut }: BootSequenceProps) {
  const [messages, setMessages] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
      if (messageIndex < bootMessages.length) {
        setMessages(prev => [...prev, bootMessages[messageIndex]]);
        messageIndex++;
        setProgress((messageIndex / bootMessages.length) * 100);
      } else {
        clearInterval(messageInterval);
      }
    }, 400);

    return () => clearInterval(messageInterval);
  }, []);

  return (
    <div 
      className={`fixed inset-0 z-50 bg-black flex flex-col items-center justify-center transition-opacity duration-1000 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Logo */}
      <div className="mb-12 text-center">
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
          DARKMATTER OS
        </h1>
        <p className="text-cyan-400 text-xl font-mono tracking-widest">QUANTUM TERMINAL v3.7</p>
      </div>

      {/* Boot Messages */}
      <div className="w-full max-w-3xl px-8 mb-8">
        <div className="bg-black/50 border border-cyan-500/30 rounded-lg p-6 h-64 overflow-y-auto font-mono text-sm">
          {messages.map((msg, index) => (
            <div 
              key={index}
              className="mb-2 text-green-400 animate-pulse"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="text-cyan-400">[{String(index).padStart(2, '0')}]</span> {msg}
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-cyan-400 text-xs font-mono mb-2">
            <span>LOADING SYSTEM</span>
            <span>{Math.floor(progress)}%</span>
          </div>
          <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-cyan-500/30">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            >
              <div className="h-full w-full bg-white/20 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scanning Effect */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan"></div>
    </div>
  );
}
