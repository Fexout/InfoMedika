import { useEffect, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  formatLocale?: boolean;
  duration?: number;
  className?: string;
}

export function AnimatedNumber({
  value,
  decimals = 0,
  formatLocale = false,
  duration = 0.45,
  className,
}: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const prevValueRef = useRef<number>(value);
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      prevValueRef.current = value;
      setDisplayValue(value);
      return;
    }

    const from = prevValueRef.current;
    const controls = animate(from, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(latest),
      onComplete: () => {
        prevValueRef.current = value;
        setDisplayValue(value);
      },
    });

    return () => {
      prevValueRef.current = value;
      controls.stop();
    };
  }, [value, duration, prefersReducedMotion]);

  const rounded = Number(displayValue.toFixed(decimals));
  const formatted = formatLocale
    ? rounded.toLocaleString('id-ID', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : decimals > 0
      ? rounded.toFixed(decimals)
      : String(Math.round(rounded));

  return <span className={className}>{formatted}</span>;
}
