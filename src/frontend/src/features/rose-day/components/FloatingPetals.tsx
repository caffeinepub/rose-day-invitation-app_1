import { useEffect, useRef } from 'react';
import { useSafeImage } from './useSafeImage';

export function FloatingPetals() {
  const containerRef = useRef<HTMLDivElement>(null);
  const petalImage = useSafeImage('/assets/generated/rose-petal-sprite.dim_512x512.png');

  useEffect(() => {
    if (!containerRef.current || !petalImage.loaded) return;

    const container = containerRef.current;
    const petalCount = 20;

    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement('div');
      petal.className = 'absolute pointer-events-none animate-float-petal';
      
      const size = 20 + Math.random() * 40;
      const startX = Math.random() * 100;
      const driftX = (Math.random() - 0.5) * 100;
      const rotateEnd = Math.random() * 720 - 360;
      const delay = Math.random() * 5;
      const duration = 8 + Math.random() * 8;
      
      petal.style.cssText = `
        left: ${startX}%;
        width: ${size}px;
        height: ${size}px;
        --drift-x: ${driftX}px;
        --rotate-end: ${rotateEnd}deg;
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
        opacity: ${0.4 + Math.random() * 0.4};
      `;

      if (petalImage.image) {
        petal.style.backgroundImage = `url(${petalImage.src})`;
        petal.style.backgroundSize = 'contain';
        petal.style.backgroundRepeat = 'no-repeat';
        petal.style.backgroundPosition = 'center';
      }

      container.appendChild(petal);
    }

    return () => {
      container.innerHTML = '';
    };
  }, [petalImage.loaded, petalImage.image, petalImage.src]);

  return <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-30" />;
}
