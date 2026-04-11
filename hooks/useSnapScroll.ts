import { useEffect, useRef } from 'react';

interface SnapSection {
  id: string;
  element: HTMLElement;
  top: number;
}

export function useSnapScroll() {
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isScrollingRef = useRef(false);
  const sectionsRef = useRef<SnapSection[]>([]);

  useEffect(() => {
    // Get all sections and their positions
    const updateSections = () => {
      const sections = document.querySelectorAll('section');
      sectionsRef.current = Array.from(sections).map((element) => {
        const id = element.id || '';
        const top = element.offsetTop;
        return { id, element, top };
      });
    };

    // Initial update
    updateSections();

    // Update on window resize
    window.addEventListener('resize', updateSections);

    // Handle scroll snap
    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const main = document.querySelector('main') as HTMLElement | null;
      if (!main) return;

      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // Set flag to ignore scroll events during auto-snap
      isScrollingRef.current = true;

      // Wait for user to stop scrolling (300ms)
      scrollTimeoutRef.current = setTimeout(() => {
        const scrollTop = main.scrollTop;
        const viewportHeight = main.clientHeight;
        const centerPoint = scrollTop + viewportHeight / 2;

        // Find the closest section
        let closestSection = sectionsRef.current[0];
        let closestDistance = Math.abs(closestSection.top - centerPoint);

        for (const section of sectionsRef.current) {
          const distance = Math.abs(section.top - centerPoint);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestSection = section;
          }
        }

        // Snap to the closest section
        main.scrollTo({
          top: closestSection.top,
          behavior: 'smooth',
        });

        // Re-enable scroll events after snap completes
        setTimeout(() => {
          isScrollingRef.current = false;
        }, 600);
      }, 300);
    };

    const main = document.querySelector('main');
    main?.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', updateSections);
      main?.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);
}
