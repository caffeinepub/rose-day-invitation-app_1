import { useEffect, useState } from 'react';
import { RosePetalBackground } from '../components/RosePetalBackground';
import { FloatingPetals } from '../components/FloatingPetals';
import { PopupCard } from '../components/PopupCard';
import { BackgroundMusicControl } from '../components/BackgroundMusicControl';
import { useSafeImage } from '../components/useSafeImage';

interface Scene5FinalSurpriseProps {
  userGestureOccurred: boolean;
}

export function Scene5FinalSurprise({ userGestureOccurred }: Scene5FinalSurpriseProps) {
  const [showImage, setShowImage] = useState(false);
  const rosesImage = useSafeImage('/assets/generated/fresh-red-roses.dim_1400x900.png');

  useEffect(() => {
    const timer = setTimeout(() => setShowImage(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center p-4">
      <RosePetalBackground />
      <FloatingPetals />
      
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-4xl w-full">
        <PopupCard className="animate-fade-in-scale">
          <div className="text-center py-10 px-6 md:px-16">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-romantic text-primary text-glow-rose leading-relaxed mb-8">
              Meri life ke sabse khubsurat gulab ko,{'\n'}
              Happy Rose Day 🌹❤️
            </h1>
            
            {showImage && rosesImage.loaded && (
              <div className="mt-8 animate-pop-in">
                <img
                  src={rosesImage.src}
                  alt="Fresh Red Roses"
                  className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl object-cover"
                />
              </div>
            )}
          </div>
        </PopupCard>
        
        <BackgroundMusicControl userGestureOccurred={userGestureOccurred} />
      </div>
      
      <footer className="absolute bottom-4 left-0 right-0 text-center z-20">
        <p className="text-sm text-foreground/60">
          © 2026. Built with ❤️ using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
