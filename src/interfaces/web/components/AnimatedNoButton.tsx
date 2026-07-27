import { useMemo, useRef, useState } from "react";

type AnimatedNoButtonProps = {
  className?: string;
};

const MAX_X = 140;
const MAX_Y = 70;
const MIN_MOVE = 90;

export default function AnimatedNoButton({
  className = "",
}: AnimatedNoButtonProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  const timeoutRef = useRef<number | null>(null);

  const randomBetween = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const moveButton = () => {
    let nextX = offset.x;
    let nextY = offset.y;

    do {
      nextX =
        (Math.random() < 0.5 ? -1 : 1) * randomBetween(0, MAX_X);

      nextY =
        (Math.random() < 0.5 ? -1 : 1) * randomBetween(0, MAX_Y);
    } while (
      Math.hypot(nextX - offset.x, nextY - offset.y) < MIN_MOVE
    );

    setOffset({
      x: nextX,
      y: nextY,
    });

    setIsMoving(true);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      setIsMoving(false);
    }, 180);
  };

  const style = useMemo(
    () => ({
      transform: `translate(${offset.x}px, ${offset.y}px)`,
      transition: isMoving
        ? "transform 180ms ease-out"
        : "transform 300ms ease-out",
    }),
    [offset, isMoving],
  );

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        type="button"
        onMouseEnter={moveButton}
        onMouseMove={moveButton}
        onFocus={moveButton}
        onTouchStart={moveButton}
        onClick={() => {
          window.location.href = "/not-allowed";
        }}
        style={style}
        className="cursor-pointer rounded-full border border-pink-200 bg-white/80 px-6 py-3 text-sm font-semibold text-pink-600 shadow-md backdrop-blur-sm transition hover:bg-pink-50 active:scale-95"
      >
        Não
      </button>
    </div>
  );
}