import { useCallback, useEffect, useRef } from 'react';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Link from 'next/link';
import MenuButton from '@src/components/dom/navbar/components/MenuButton';
import MenuLinks from '@src/components/dom/navbar/components/MenuLinks';
import clsx from 'clsx';
import styles from '@src/components/dom/navbar/styles/index.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useRouter } from 'next/router';
import useScroll from '@src/hooks/useScroll';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Navbar() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const brandRef = useRef(null);
  const [lenis, setIsContactOpen] = useStore(
    useShallow((state) => [state.lenis, state.setIsContactOpen]),
  );

  // Reset DUCNGVAN brand visibility & position on route change
  useEffect(() => {
    if (brandRef.current) {
      brandRef.current.style.transform = 'translate3d(0, 0, 0)';
      brandRef.current.style.opacity = '1';
      brandRef.current.style.pointerEvents = 'all';
    }
  }, [router.asPath]);

  // Scroll DUCNGVAN naturally upward out of view as the user scrolls down
  useScroll(({ scroll }) => {
    if (!brandRef.current) return;
    const y = Math.min(scroll, 180);
    const opacity = Math.max(0, 1 - scroll / 110);
    brandRef.current.style.transform = `translate3d(0, -${y}px, 0)`;
    brandRef.current.style.opacity = `${opacity}`;
    brandRef.current.style.pointerEvents = scroll > 90 ? 'none' : 'all';
  });

  const scrollToPosition = useCallback(
    (position, duration = 1.5) => {
      if (lenis) {
        lenis.scrollTo(position, {
          duration,
          force: true,
          easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
          onComplete: () => {
            lenis.start();
          },
        });
      }
    },
    [lenis],
  );

  const goToTop = useCallback(() => {
    if (router.pathname === '/') {
      scrollToPosition(0);
    }
  }, [router.pathname, scrollToPosition]);

  return (
    <>
      <MenuLinks />

      <header className={styles.root} role="banner">
        <div className={styles.innerHeader}>
          <Link
            ref={brandRef}
            onClick={goToTop}
            aria-label="Go home"
            scroll={false}
            href="/"
            className={styles.brandLink}
          >
            <h4 className={clsx('bold', 'h4')}>DUCNGVAN</h4>
          </Link>

          <div className={styles.rightContainer}>
            {!isMobile && (
              <ButtonLink
                onClick={() => setIsContactOpen(true)}
                href="mailto:ducnva.wk@gmail.com"
                label="GET IN TOUCH"
              />
            )}
            <MenuButton />
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
