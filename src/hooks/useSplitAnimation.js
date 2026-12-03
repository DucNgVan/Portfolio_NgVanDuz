import SplitType from 'split-type';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';

const useSplitAnimation = (ref, styles) => {
  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return undefined;

    const splitted = new SplitType(ref.current, {
      types: 'chars',
      tagName: 'span',
      charClass: styles.char,
    });

    splitted.chars?.forEach((char, i) => {
      char.style.setProperty('--i', i);
    });

    return () => {
      try {
        splitted.revert();
      } catch (e) {
        // Ignore if node already unmounted
      }
    };
  }, []);
};

export default useSplitAnimation;
