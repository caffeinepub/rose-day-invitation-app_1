import { useEffect, useRef } from 'react';
import { useSafeImage } from './useSafeImage';

export function RosePetalBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalImage = useSafeImage('/assets/generated/rose-petal-sprite.dim_512x512.png');
  const animationFrameRef = useRef<number | null>(null);
  const petalsRef = useRef<Array<{
    x: number;
    y: number;
    size: number;
    speed: number;
    rotation: number;
    rotationSpeed: number;
    opacity: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !petalImage.loaded) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize petals
    if (petalsRef.current.length === 0) {
      for (let i = 0; i < 15; i++) {
        petalsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height - canvas.height,
          size: 20 + Math.random() * 30,
          speed: 0.3 + Math.random() * 0.7,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 2,
          opacity: 0.3 + Math.random() * 0.4,
        });
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petalsRef.current.forEach((petal) => {
        ctx.save();
        ctx.globalAlpha = petal.opacity;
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

        petal.y += petal.speed;
        petal.x += Math.sin(petal.y * 0.01) * 0.5;
        petal.rotation += petal.rotationSpeed;

        if (petal.y > canvas.height + 50) {
          petal.y = -50;
          petal.x = Math.random() * canvas.width;
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [petalImage.loaded, petalImage.image]);

  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 dark:from-rose-950 dark:via-pink-950 dark:to-red-950" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.6 }}
      />
    </>
  );
}
