import { useState, useEffect } from 'react';
import { RosePetalBackground } from '../components/RosePetalBackground';
import { PopupCard } from '../components/PopupCard';
import { RoseButton } from '../components/RoseButton';
import { ArrowPointerHint } from '../components/ArrowPointerHint';
import { useSafeImage } from '../components/useSafeImage';

interface Scene2FirstClickProps {
  onComplete: () => void;
}

export function Scene2FirstClick({ onComplete }: Scene2FirstClickProps) {
  const [showCauliflower, setShowCauliflower] = useState(false);
  const cauliflowerImage = useSafeImage('/assets/generated/cauliflower-pop.dim_1024x1024.png');

  useEffect(() => {
    const timer = setTimeout(() => setShowCauliflower(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center p-4">
      <RosePetalBackground />
      
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-3xl w-full">
        <PopupCard className="animate-fade-in-scale">
          <div className="text-center py-8 px-6 md:px-12">
            <h2 className="text-3xl md:text-4xl font-elegant font-semibold text-primary mb-6">
              Happy Rose Day 🌹
            </h2>
            
            <p className="text-lg md:text-xl text-foreground/90 leading-relaxed whitespace-pre-line">
              Waise tumhe rose dena tha,{'\n'}
              par mummy ne gobi manga li thi,{'\n'}
              toh galti se mix ho gaya 😅
            </p>
            
            {showCauliflower && cauliflowerImage.loaded && (
              <div className="mt-8 animate-pop-in">
                <img
                  src={cauliflowerImage.src}
                  alt="Cauliflower"
                  className="w-48 h-48 md:w-64 md:h-64 mx-auto object-contain drop-shadow-2xl"
                />
              </div>
            )}
          </div>
        </PopupCard>
        
        {showCauliflower && (
          <div className="relative animate-fade-in-up">
            <RoseButton onClick={onComplete} />
            <ArrowPointerHint />
          </div>
        )}
      </div>
    </div>
  );
}
