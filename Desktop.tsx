import { useState } from 'react';
import Window from './Window';
import Terminal from './apps/Terminal';
import Notes from './apps/Notes';
import NetworkScanner from './apps/NetworkScanner';
import SystemMonitor from './apps/SystemMonitor';
import CryptoTracker from './apps/CryptoTracker';
import AIAssistant from './apps/AIAssistant';
import MusicPlayer from './apps/MusicPlayer';
import SystemLogs from './apps/SystemLogs';
import FileManager from './apps/FileManager';

interface AppWindow {
  id: string;
  title: string;
  icon: string;
  component: React.ComponentType;
  zIndex: number;
}

interface AppDefinition {
  id: string;
  title: string;
  icon: string;
  component: React.ComponentType;
}

const apps: AppDefinition[] = [
  { id: 'terminal', title: 'Terminal', icon: '⌘', component: Terminal },
  { id: 'notes', title: 'Notes', icon: '📝', component: Notes },
  { id: 'network', title: 'Network Scanner', icon: '🛰️', component: NetworkScanner },
  { id: 'monitor', title: 'System Monitor', icon: '📊', component: SystemMonitor },
  { id: 'crypto', title: 'Crypto Tracker', icon: '₿', component: CryptoTracker },
  { id: 'ai', title: 'AI Assistant', icon: '🤖', component: AIAssistant },
  { id: 'music', title: 'Music Player', icon: '🎵', component: MusicPlayer },
  { id: 'logs', title: 'System Logs', icon: '📋', component: SystemLogs },
  { id: 'files', title: 'File Manager', icon: '📁', component: FileManager },
];

export default function Desktop() {
  const [windows, setWindows] = useState<AppWindow[]>([]);
  const [nextZIndex, setNextZIndex] = useState(100);
  const [currentTime, setCurrentTime] = useState(new Date());

  useState(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  });

  const openApp = (app: AppDefinition) => {
    const existingWindow = windows.find(w => w.id === app.id);
    
    if (existingWindow) {
      focusWindow(app.id);
    } else {
      const newWindow: AppWindow = {
        ...app,
        zIndex: nextZIndex
      };
      setWindows([...windows, newWindow]);
      setNextZIndex(nextZIndex + 1);
    }
  };

  const closeWindow = (id: string) => {
    setWindows(windows.filter(w => w.id !== id));
  };

  const focusWindow = (id: string) => {
    setWindows(windows.map(w => ({
      ...w,
      zIndex: w.id === id ? nextZIndex : w.zIndex
    })));
    setNextZIndex(nextZIndex + 1);
  };

  return (
    <div className="relative w-full h-full flex flex-col">
      {/* Desktop Background */}
      <div className="flex-1 relative overflow-hidden">
        {/* Glowing Grid */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        ></div>

        {/* Desktop Icons */}
        <div className="absolute top-4 left-4 grid grid-cols-1 gap-4 z-10">
          {apps.map((app) => (
            <button
              key={app.id}
              onDoubleClick={() => openApp(app)}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-cyan-500/10 transition-colors group cursor-pointer"
            >
              <div className="text-4xl filter drop-shadow-lg group-hover:scale-110 transition-transform">
                {app.icon}
              </div>
              <span className="text-cyan-400 text-xs font-mono text-center">
                {app.title}
              </span>
            </button>
          ))}
        </div>

        {/* Windows */}
        {windows.map((window) => (
          <Window
            key={window.id}
            title={window.title}
            icon={window.icon}
            onClose={() => closeWindow(window.id)}
            onFocus={() => focusWindow(window.id)}
            zIndex={window.zIndex}
            initialX={100 + windows.indexOf(window) * 30}
            initialY={50 + windows.indexOf(window) * 30}
          >
            <window.component />
          </Window>
        ))}

        {/* Welcome Message */}
        {windows.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                DARKMATTER OS
              </h1>
              <p className="text-cyan-400 text-xl font-mono mb-8">
                Double-click an app to launch
              </p>
              <div className="text-gray-500 text-sm font-mono">
                System Status: ONLINE | Security: MAXIMUM | Threat Level: MINIMAL
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Taskbar */}
      <div className="h-14 bg-gray-900/95 backdrop-blur-md border-t border-cyan-500/30 flex items-center justify-between px-4 z-50">
        {/* Start Menu */}
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded font-mono font-bold text-sm hover:from-cyan-500 hover:to-blue-500 transition-all">
            ⚡ START
          </button>
          
          {/* Running Apps */}
          <div className="flex gap-2">
            {windows.map((window) => (
              <button
                key={window.id}
                onClick={() => focusWindow(window.id)}
                className="px-3 py-1 bg-cyan-600/30 hover:bg-cyan-600/50 rounded text-sm font-mono flex items-center gap-2 transition-colors"
              >
                <span>{window.icon}</span>
                <span className="text-cyan-400">{window.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* System Tray */}
        <div className="flex items-center gap-6 text-sm font-mono">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400">ONLINE</span>
          </div>
          
          <div className="text-cyan-400">
            CPU: {(Math.random() * 100).toFixed(1)}%
          </div>
          
          <div className="text-purple-400">
            RAM: {(60 + Math.random() * 30).toFixed(1)}%
          </div>
          
          <div className="text-cyan-400 font-bold">
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
}
