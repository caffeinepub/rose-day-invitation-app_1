import { useSafeImage } from './useSafeImage';

export function ArrowPointerHint() {
  const arrowImage = useSafeImage('/assets/generated/arrow-pointer.dim_512x512.png');

  return (
    <div className="absolute -right-20 md:-right-32 top-1/2 -translate-y-1/2 flex items-center gap-2 animate-bounce-arrow">
      {arrowImage.loaded && arrowImage.image ? (
        <img
          src={arrowImage.src}
          alt=""
          className="w-16 h-16 md:w-20 md:h-20 object-contain opacity-80"
        />
      ) : (
        <div className="text-4xl md:text-5xl opacity-80">👉</div>
      )}
      <span className="text-lg md:text-xl font-elegant font-semibold text-primary whitespace-nowrap">
        Click Here
      </span>
    </div>
  );
}
