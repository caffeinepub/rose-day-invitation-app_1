import { useState, useEffect } from 'react';

interface SafeImageState {
  loaded: boolean;
  error: boolean;
  src: string;
  image: HTMLImageElement | null;
}

export function useSafeImage(src: string): SafeImageState {
  const [state, setState] = useState<SafeImageState>({
    loaded: false,
    error: false,
    src,
    image: null,
  });

  useEffect(() => {
    const img = new Image();
    
    img.onload = () => {
      setState({
        loaded: true,
        error: false,
        src,
        image: img,
      });
    };
    
    img.onerror = () => {
      setState({
        loaded: false,
        error: true,
        src,
        image: null,
      });
    };
    
    img.src = src;
    
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return state;
}
