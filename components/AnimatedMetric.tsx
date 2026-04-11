'use client';

import { useEffect, useRef, useState } from 'react';

interface AnimatedMetricProps {
  value: string;
  label: string;
  delay?: number;
}

export default function AnimatedMetric({ value, label, delay = 0 }: AnimatedMetricProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [displayValue, setDisplayValue] = useState('0');
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isVisible) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);
    return () => observer.unobserve(element);
  }, [isVisible]);

  // Extract numeric part from value for animation
  useEffect(() => {
    if (!isVisible) return;

    // Match the full pattern: prefix (optional) + number (with optional decimal) + suffix (optional)
    // e.g., "$3.6M", ">$6M", "$175M+", "100%", "3-Way"
    const numericMatch = value.match(/(\d+\.?\d*)/);
    if (!numericMatch) {
      // No numeric value to animate, just show as-is
      setDisplayValue(value);
      return;
    }

    const numericValue = numericMatch[0];
    const numericIndex = value.indexOf(numericValue);
    const prefix = value.substring(0, numericIndex);
    const suffix = value.substring(numericIndex + numericValue.length);
    
    const targetNumber = parseFloat(numericValue);
    const hasDecimal = numericValue.includes('.');
    const decimalPlaces = hasDecimal ? numericValue.split('.')[1].length : 0;
    const duration = 1500; // 1.5 seconds
    const startTime = Date.now() + delay;

    const animateNumber = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const currentNumber = progress * targetNumber;
      // Format with proper decimal places if needed
      const displayNumber = hasDecimal 
        ? currentNumber.toFixed(decimalPlaces)
        : Math.floor(currentNumber);
      
      setDisplayValue(`${prefix}${displayNumber}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animateNumber);
      }
    };

    requestAnimationFrame(animateNumber);
  }, [isVisible, value, delay]);

  return (
    <div
      ref={elementRef}
      className="metric-compact animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="metric-value">{displayValue}</div>
      <div className="metric-label">{label}</div>
    </div>
  );
}
