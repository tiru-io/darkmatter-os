import { useState, useRef, useEffect, ReactNode } from 'react';

interface WindowProps {
  title: string;
  icon: string;
  children: ReactNode;
  onClose: () => void;
  onFocus: () => void;
  initialX?: number;
  initialY?: number;
  width?: number;
  height?: number;
  zIndex: number;
}

export default function Window({
  title,
  icon,
  children,
  onClose,
  onFocus,
  initialX = 100,
  initialY = 100,
  width = 600,
  height = 400,
  zIndex
}: WindowProps) {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [size, setSize] = useState({ width, height });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [maximized, setMaximized] = useState(false);
  const [prevState, setPrevState] = useState({ position, size });
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.window-header')) {
      onFocus();
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFocus();
    setIsResizing(true);
    setDragStart({
      x: e.clientX,
      y: e.clientY
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && !maximized) {
        setPosition({
          x: e.clientX - dragStart.x,
          y: Math.max(0, e.clientY - dragStart.y)
        });
      } else if (isResizing) {
        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;
        
        setSize({
          width: Math.max(300, size.width + deltaX),
          height: Math.max(200, size.height + deltaY)
        });
        
        setDragStart({
          x: e.clientX,
          y: e.clientY
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragStart, position, size, maximized]);

  const handleMaximize = () => {
    if (maximized) {
      setPosition(prevState.position);
      setSize(prevState.size);
    } else {
      setPrevState({ position, size });
      setPosition({ x: 0, y: 0 });
      setSize({ width: window.innerWidth, height: window.innerHeight - 60 });
    }
    setMaximized(!maximized);
  };

  return (
    <div
      ref={windowRef}
      className="absolute bg-gray-900/95 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-2xl shadow-cyan-500/20 overflow-hidden"
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
        zIndex
      }}
      onMouseDown={() => onFocus()}
    >
      {/* Window Header */}
      <div
        className="window-header bg-gradient-to-r from-gray-800/90 to-gray-900/90 border-b border-cyan-500/30 px-4 py-2 flex items-center justify-between cursor-move select-none"
        onMouseDown={handleMouseDown}
        onDoubleClick={handleMaximize}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span className="text-cyan-400 font-mono text-sm font-semibold">{title}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleMaximize}
            className="w-6 h-6 rounded bg-yellow-500/80 hover:bg-yellow-400 transition-colors flex items-center justify-center"
          >
            <span className="text-black text-xs">□</span>
          </button>
          <button
            onClick={onClose}
            className="w-6 h-6 rounded bg-red-500/80 hover:bg-red-400 transition-colors flex items-center justify-center"
          >
            <span className="text-black text-xs">×</span>
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="h-[calc(100%-40px)] overflow-auto bg-black/40">
        {children}
      </div>

      {/* Resize Handle */}
      {!maximized && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize"
          onMouseDown={handleResizeMouseDown}
        >
          <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-cyan-500/50"></div>
        </div>
      )}
    </div>
  );
}
