import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useSafeAudio } from './useSafeAudio';
import { Button } from '@/components/ui/button';

interface BackgroundMusicControlProps {
  userGestureOccurred: boolean;
}

export function BackgroundMusicControl({ userGestureOccurred }: BackgroundMusicControlProps) {
  const [isMuted, setIsMuted] = useState(false);
  const audio = useSafeAudio('/assets/generated/soft-background-music.mp3');

  useEffect(() => {
    if (userGestureOccurred && audio.loaded && audio.audio) {
      audio.audio.loop = true;
      audio.audio.volume = 0.3;
      
      const playPromise = audio.audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay was prevented, user will need to click the control
        });
      }
    }
  }, [userGestureOccurred, audio.loaded, audio.audio]);

  const toggleMute = () => {
    if (audio.audio) {
      if (isMuted) {
        audio.audio.play().catch(() => {});
        audio.audio.volume = 0.3;
      } else {
        audio.audio.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  if (!audio.loaded) return null;

  return (
    <div className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-40 animate-fade-in-scale">
      <Button
        onClick={toggleMute}
        variant="secondary"
        size="icon"
        className="w-14 h-14 rounded-full box-glow-rose hover:scale-110 transition-transform"
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6" />
        ) : (
          <Volume2 className="w-6 h-6" />
        )}
      </Button>
    </div>
  );
}
