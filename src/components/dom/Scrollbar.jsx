import { useEffect, useRef } from 'react';

import gsap from 'gsap';
import styles from '@src/components/dom/styles/scrollbar.module.scss';
import useScroll from '@src/hooks/useScroll';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Scrollbar() {
  const progressBar = useRef();
  const scrollbarRef = useRef();
  const fadeTimeoutRef = useRef(null);
  const [isLoading, isMenuOpen] = useStore(useShallow((state) => [state.isLoading, state.isMenuOpen]));

  const updateScrollbar = (scroll, limit) => {
    if (!progressBar.current || !limit) return;
    const progress = scroll / limit;
    const maxTopValueInVh = 80 - 6;
    const newTopValueInVh = Math.min(maxTopValueInVh, Math.max(0, progress * maxTopValueInVh));

    gsap.to(progressBar.current, {
      top: `${newTopValueInVh}svh`,
      duration: 0.3,
      overwrite: 'auto',
    });
  };

  useScroll(
    ({ scroll, limit }) => {
      if (!scrollbarRef.current || !progressBar.current) return;
      if (!isLoading && !isMenuOpen) {
        gsap.to(scrollbarRef.current, { opacity: 1, duration: 0.3, overwrite: 'auto' });
        updateScrollbar(scroll, limit);

        clearTimeout(fadeTimeoutRef.current);
        fadeTimeoutRef.current = setTimeout(() => {
          if (scrollbarRef.current) {
            gsap.to(scrollbarRef.current, { opacity: 0, duration: 0.5, overwrite: 'auto' });
          }
        }, 1500);
      }
    },
    [isLoading, isMenuOpen],
  );

  useEffect(
    () => () => {
      clearTimeout(fadeTimeoutRef.current);
    },
    [],
  );

  return (
    <div id="scrollbar" ref={scrollbarRef} className={styles.scrollbar} style={isLoading ? { opacity: 0, pointerEvents: 'none' } : undefined} aria-hidden="true">
      <div ref={progressBar} className={styles.inner} />
    </div>
  );
}

export default Scrollbar;
