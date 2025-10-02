import { useEffect, useRef, useState } from 'react';
import useCountUp from '@/hooks/useCountUp';

interface StatsCounterProps {
  target: number;
  suffix?: string;
  label: string;
  className?: string;
}

export default function StatsCounter({ target, suffix = '', label, className = '' }: StatsCounterProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(isVisible ? target : 0, 2000);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-testid={`stat-counter-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="text-5xl font-mono font-bold text-accent mb-2 stat-counter">
        {Math.floor(count)}{suffix}
      </div>
      <div className="text-gray-300 text-sm font-medium">{label}</div>
    </div>
  );
}
