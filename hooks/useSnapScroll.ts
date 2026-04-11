import { useEffect, useRef } from 'react';

interface SnapSection {
  id: string;
  element: HTMLElement;
  top: number;
}

export function useSnapScroll() {
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSnappingRef = useRef(false);
  const lastScrollTopRef = useRef(0);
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
      const main = document.querySelector('main') as HTMLElement | null;
      if (!main) return;

      const currentScrollTop = main.scrollTop;

      // If we're actively snapping, don't interrupt
      if (isSnappingRef.current) {
        lastScrollTopRef.current = currentScrollTop;
        return;
      }

      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      lastScrollTopRef.current = currentScrollTop;

      // Wait for user to stop scrolling (350ms)
      scrollTimeoutRef.current = setTimeout(() => {
        const main = document.querySelector('main') as HTMLElement | null;
        if (!main) return;

        const scrollTop = main.scrollTop;
        const viewportHeight = main.clientHeight;

        // Find the closest section to the top of the viewport
        let closestSection = sectionsRef.current[0];
        let closestDistance = Math.abs(closestSection.top - scrollTop);

        for (const section of sectionsRef.current) {
          const distance = Math.abs(section.top - scrollTop);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestSection = section;
          }
        }

        // Only snap if we're reasonably close (within 2 viewport heights)
        if (closestDistance > viewportHeight * 2) {
          return;
        }

        // Snap to the closest section
        isSnappingRef.current = true;
        main.scrollTo({
          top: closestSection.top,
          behavior: 'smooth',
        });

        // Re-enable scroll detection after snap completes
        setTimeout(() => {
          isSnappingRef.current = false;
        }, 800);
      }, 350);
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
