import { useEffect, useRef } from 'react';
import { useSafeImage } from './useSafeImage';

interface RosePetalTransitionOverlayProps {
  isActive: boolean;
}

export function RosePetalTransitionOverlay({ isActive }: RosePetalTransitionOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalImage = useSafeImage('/assets/generated/rose-petal-sprite.dim_512x512.png');
  const animationFrameRef = useRef<number | null>(null);
  const petalsRef = useRef<Array<{
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    rotation: number;
    rotationSpeed: number;
    opacity: number;
  }>>([]);

  useEffect(() => {
    if (!isActive) {
      petalsRef.current = [];
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas || !petalImage.loaded) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Create burst of petals
    petalsRef.current = [];
    for (let i = 0; i < 40; i++) {
      const angle = (Math.PI * 2 * i) / 40;
      const speed = 3 + Math.random() * 5;
      petalsRef.current.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        size: 30 + Math.random() * 40,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        opacity: 0.7 + Math.random() * 0.3,
      });
    }

    let frame = 0;
    const maxFrames = 60;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petalsRef.current.forEach((petal) => {
        ctx.save();
        ctx.globalAlpha = petal.opacity * (1 - frame / maxFrames);
        ctx.translate(petal.x, petal.y);
        ctx.rotate((petal.rotation * Math.PI) / 180);

        if (petalImage.image) {
          ctx.drawImage(
            petalImage.image,
            -petal.size / 2,
            -petal.size / 2,
            petal.size,
            petal.size
          );
        }

        ctx.restore();

        petal.x += petal.speedX;
        petal.y += petal.speedY;
        petal.rotation += petal.rotationSpeed;
        petal.speedY += 0.2; // gravity
      });

      frame++;
      if (frame < maxFrames) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, petalImage.loaded, petalImage.image]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100/80 via-pink-100/80 to-red-100/80 dark:from-rose-900/80 dark:via-pink-900/80 dark:to-red-900/80 animate-pulse" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
