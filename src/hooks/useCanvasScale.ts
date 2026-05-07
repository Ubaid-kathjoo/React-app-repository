import { useRef, useState, useEffect } from "react";

export const useCanvasScale = (canvasWidth: number) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const calculate = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const available = el.getBoundingClientRect().width - 64;
      const next = parseFloat(Math.min(1, available / canvasWidth).toFixed(3));

      // Dead zone — prevents micro-updates causing re-renders
      setScale((prev) => (Math.abs(prev - next) > 0.002 ? next : prev));
    };

    const timer = setTimeout(calculate, 50);
    window.addEventListener("resize", calculate);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculate);
    };
  }, [canvasWidth]);

  return { wrapperRef, scale };
};
