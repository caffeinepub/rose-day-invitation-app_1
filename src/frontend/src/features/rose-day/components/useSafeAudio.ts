import { useState, useEffect } from 'react';

interface SafeAudioState {
  loaded: boolean;
  error: boolean;
  audio: HTMLAudioElement | null;
}

export function useSafeAudio(src: string): SafeAudioState {
  const [state, setState] = useState<SafeAudioState>({
    loaded: false,
    error: false,
    audio: null,
  });

  useEffect(() => {
    const audio = new Audio();
    
    const handleCanPlay = () => {
      setState({
        loaded: true,
        error: false,
        audio,
      });
    };
    
    const handleError = () => {
      setState({
        loaded: false,
        error: true,
        audio: null,
      });
    };
    
    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('error', handleError);
    audio.src = src;
    audio.load();
    
    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, [src]);

  return state;
}
