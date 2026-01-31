'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface AnimatedCounterProps {
  end: number | string;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export default function AnimatedCounter({
  end,
  duration = 2,
  suffix = '',
  prefix = '',
  className = ''
}: AnimatedCounterProps) {
  const [count, setCount] = useState<number | string>(0);
  const counterRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;

            // Handle string values like "500+" or "$2B+"
            const numericValue = typeof end === 'string' ? parseFloat(end.replace(/[^0-9.]/g, '')) : end;

            gsap.to({}, {
              duration: duration,
              ease: "power2.out",
              onUpdate: function () {
                const progress = this.progress();
                const current = Math.floor(progress * numericValue);

                // Reconstruct the display value
                let displayValue = current.toString();
                if (typeof end === 'string') {
                  // Preserve the original format
                  if (end.includes('+')) displayValue += '+';
                  if (end.includes('B')) displayValue += 'B+';
                  if (end.includes('%')) displayValue += '%';
                }

                setCount(displayValue);
              }
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, [end, duration]);

  return (
    <div ref={counterRef} className={className}>
      {prefix}{count}{suffix}
    </div>
  );
}
