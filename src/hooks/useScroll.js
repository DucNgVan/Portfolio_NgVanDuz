import { useRef } from 'react';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function useScroll(callback, deps = []) {
  const [lenis] = useStore(useShallow((state) => [state.lenis]));
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useIsomorphicLayoutEffect(() => {
    if (!lenis) return undefined;

    const handler = (instance) => {
      callbackRef.current?.(instance);
    };

    lenis.on('scroll', handler);
    lenis.emit();

    return () => {
      lenis.off('scroll', handler);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis, ...deps]);
}
export default useScroll;
