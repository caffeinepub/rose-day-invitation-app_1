import { useState, useEffect } from 'react';
import { RosePetalBackground } from '../components/RosePetalBackground';
import { PopupCard } from '../components/PopupCard';
import { roseDayTheme } from '../roseDayTheme';

interface Scene1OpeningProps {
  onComplete: () => void;
}

export function Scene1Opening({ onComplete }: Scene1OpeningProps) {
  const [showHey, setShowHey] = useState(false);
  const [showName, setShowName] = useState(false);

  useEffect(() => {
    const heyTimer = setTimeout(() => setShowHey(true), 300);
    const nameTimer = setTimeout(() => setShowName(true), 1300);
    
    return () => {
      clearTimeout(heyTimer);
      clearTimeout(nameTimer);
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center p-4">
      <RosePetalBackground />
      
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-2xl w-full">
        {showHey && (
          <PopupCard className="animate-fade-in-scale">
            <div className="text-center py-6 px-8">
              <p className="text-4xl md:text-5xl font-elegant font-semibold text-primary">
                Hey!
              </p>
            </div>
          </PopupCard>
        )}
        
        {showName && (
          <PopupCard className="animate-fade-in-up">
            <div className="text-center py-8 px-10">
              <h1 className="text-6xl md:text-8xl font-romantic text-primary text-glow-rose mb-8">
                Roshni
              </h1>
              
              <button
                onClick={onComplete}
                className={`${roseDayTheme.button} px-12 py-4 text-lg md:text-xl animate-pulse-glow`}
              >
                Click Here
              </button>
            </div>
          </PopupCard>
        )}
      </div>
    </div>
  );
}
