import SplitType from 'split-type';
import gsap from 'gsap';
import styles from '@src/components/animationComponents/textOpacity/textOpacity.module.scss';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';

function TextOpacity({ children, trigger }) {
  const containerRef = useRef();

  useIsomorphicLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let splitted;
    const ctx = gsap.context(() => {
      splitted = new SplitType(element, { types: 'words' });
      splitted.words.forEach((word) => gsap.set(word, { opacity: 0 }));

      gsap.fromTo(
        splitted.words,
        {
          'will-change': 'opacity, transform',
          z: () => gsap.utils.random(280, 560),
          opacity: 0,
          xPercent: () => gsap.utils.random(-22, 22),
          yPercent: () => gsap.utils.random(-10, 10),
          rotationX: () => gsap.utils.random(-65, 65),
        },
        {
          ease: 'expo',
          opacity: 1,
          rotationX: 0,
          rotationY: 0,
          xPercent: 0,
          yPercent: 0,
          z: 0,
          scrollTrigger: {
            trigger,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            scroller: document?.querySelector('main'),
            invalidateOnRefresh: true,
          },
          stagger: {
            each: 0.006,
            from: 'random',
          },
        },
      );
    }, element);

    return () => {
      ctx.revert();
      try {
        splitted?.revert();
      } catch (e) {
        // Ignore if node already unmounted
      }
    };
  }, [trigger]);

  return (
    <div ref={containerRef} className={styles.title}>
      {children}
    </div>
  );
}

export default TextOpacity;
