import { useEffect, useState } from "react";

interface CountUpOptions {
  duration?: number;
  start?: number;
}

export function useCountUp(
  target: number,
  { duration = 1500, start = 0 }: CountUpOptions,
) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    let animationFrame: number;
    let startTime: number | null = null;

    const animate = (timeStamp: number) => {
      if (!startTime) startTime = timeStamp;

      const progress = Math.min((timeStamp - startTime) / duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(start + (target - start) * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [target, start, duration]);

  return count;
}
