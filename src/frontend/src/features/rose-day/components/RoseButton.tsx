import { useSafeImage } from './useSafeImage';

interface RoseButtonProps {
  onClick: () => void;
}

export function RoseButton({ onClick }: RoseButtonProps) {
  const roseImage = useSafeImage('/assets/generated/rose-button.dim_512x512.png');

  if (!roseImage.loaded) {
    return (
      <button
        onClick={onClick}
        className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-rose-400 to-red-600 hover:from-rose-500 hover:to-red-700 transition-all duration-300 hover:scale-110 active:scale-95 box-glow-rose-strong animate-gentle-float"
        aria-label="Rose button"
      >
        <span className="text-5xl">🌹</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="relative w-32 h-32 md:w-40 md:h-40 transition-all duration-300 hover:scale-110 active:scale-95 animate-gentle-float focus:outline-none focus:ring-4 focus:ring-primary/50 rounded-full"
      aria-label="Rose button"
      style={{
        filter: 'drop-shadow(0 10px 30px rgba(220, 38, 38, 0.4))',
      }}
    >
      <img
        src={roseImage.src}
        alt="Rose"
        className="w-full h-full object-contain"
      />
    </button>
  );
}
