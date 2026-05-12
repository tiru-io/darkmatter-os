import { useState, useEffect } from 'react';
import BootSequence from './components/BootSequence';
import Desktop from './components/Desktop';
import MatrixRain from './components/MatrixRain';

function App() {
  const [booted, setBooted] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Boot sequence takes 5 seconds
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setBooted(true), 1000);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <MatrixRain />
      
      {!booted ? (
        <BootSequence fadeOut={fadeOut} />
      ) : (
        <Desktop />
      )}
    </div>
  );
}

export default App;
