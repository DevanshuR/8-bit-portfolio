import { useEffect, useRef, useState } from 'react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ParallaxImage({ src, alt, className = '' }: ParallaxImageProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const windowCenter = window.innerHeight / 2;

      // Calculate scroll progress (0 = below viewport, 1 = center viewport, 2 = above)
      const scrollProgress = 1 - (elementCenter - windowCenter) / (window.innerHeight / 2);
      
      // Apply parallax zoom effect based on scroll position
      const zoom = 1 + Math.max(0, Math.min(scrollProgress * 0.08, 0.08));
      
      if (elementRef.current) {
        elementRef.current.style.transform = `scale(${zoom})`;
      }

      // Trigger animation when entering viewport
      if (rect.top < window.innerHeight && rect.bottom > 0 && !isScrolling) {
        setIsScrolling(true);
        elementRef.current.classList.add('scrolling');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolling]);

  return (
    <div ref={elementRef} className={`parallax-zoom ${className}`}>
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}
