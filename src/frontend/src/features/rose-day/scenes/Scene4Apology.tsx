import { RosePetalBackground } from '../components/RosePetalBackground';
import { PopupCard } from '../components/PopupCard';
import { roseDayTheme } from '../roseDayTheme';

interface Scene4ApologyProps {
  onComplete: () => void;
}

export function Scene4Apology({ onComplete }: Scene4ApologyProps) {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center p-4">
      <RosePetalBackground />
      
      <div className="relative z-10 flex flex-col items-center max-w-2xl w-full">
        <PopupCard className="animate-fade-in-scale">
          <div className="text-center py-10 px-8 md:px-14">
            <p className="text-2xl md:text-3xl font-elegant text-foreground/90 mb-10 leading-relaxed">
              Sorry yaar, bura toh nahi laga na?
            </p>
            
            <button
              onClick={onComplete}
              className={`${roseDayTheme.button} px-10 py-4 text-lg md:text-xl animate-pulse-glow`}
            >
              Theek hai ❤️ Click Here
            </button>
          </div>
        </PopupCard>
      </div>
    </div>
  );
}
