import { useCallback, useRef } from 'react';

import Arrow from '@src/components/imageComponents/Arrow';
import gsap from 'gsap';
import styles from '@src/components/dom/styles/footer.module.scss';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function GoTop() {
  const buttonRef = useRef(null);
  const spanRef = useRef(null);
  const relsRef = useRef({ relX: 50, relY: 50 });
  const [lenis] = useStore(useShallow((state) => [state.lenis]));

  const scrollToTop = useCallback(() => {
    if (!lenis) return;
    lenis.scrollTo(0, {
      duration: 1.5,
      force: true,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      onComplete: () => {
        lenis.start();
      },
    });
  }, [lenis]);

  const handleMouseEnter = useCallback((e) => {
    const button = buttonRef.current;
    const span = spanRef.current;
    if (!button || !span) return;

    const { clientX, clientY } = e;
    const parentOffset = button.getBoundingClientRect();
    const isTop = clientY < parentOffset.top + parentOffset.height / 2;
    const relX = parentOffset.width ? ((clientX - parentOffset.left) / parentOffset.width) * 100 : 50;
    const relY = isTop ? 0 : 100;

    relsRef.current = { relX, relY };

    gsap.killTweensOf(span);
    gsap.set(span, { top: `${relY}%`, left: `${relX}%` });
  }, []);

  const handleMouseLeave = useCallback(() => {
    const span = spanRef.current;
    if (!span) return;
    const { relX, relY } = relsRef.current;

    gsap.to(span, {
      duration: 0.6,
      top: `${relY}%`,
      left: `${relX}%`,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, []);

  return (
    <button type="button" ref={buttonRef} aria-label="Scroll to top" onClick={scrollToTop} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className={styles.circleButton}>
      <Arrow className={styles.arrowClassic} />
      <span className={styles.ball} ref={spanRef} aria-hidden="true" />
    </button>
  );
}

export default GoTop;
