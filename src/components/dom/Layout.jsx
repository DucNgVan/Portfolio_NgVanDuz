import React, { useCallback, useMemo, useRef, useState } from 'react';
import { SwitchTransition, Transition as ReactTransition } from 'react-transition-group';

import Footer from '@src/components/dom/Footer';
import PreFooter from '@src/components/dom/PreFooter';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import gsap from 'gsap';
import styles from '@src/components/dom/styles/layout.module.scss';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Layout({ children, layoutRef, mainRef, router }) {
  const [lenis, introOut, setIsLoading, isMenuOpen, setIsMenuOpen, setIsAbout] =
    useStore(
      useShallow((state) => [
        state.lenis,
        state.introOut,
        state.setIsLoading,
        state.isMenuOpen,
        state.setIsMenuOpen,
        state.setIsAbout,
      ]),
    );

  const enterTimelineRef = useRef();
  const exitTimelineRef = useRef();
  const [isEntering, setIsEntering] = useState(false);

  const menuTime = useMemo(() => (isMenuOpen ? 0.55 : 0), [isMenuOpen]);

  // Single-pass enter: hold GIF briefly, then lift loader once while scaling new page 0.95 -> 1
  const handleEnter = useCallback(() => {
    if (!introOut) return;
    if (exitTimelineRef.current) exitTimelineRef.current.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        const currentLenis = useStore.getState().lenis;
        const headerDoneEl = document?.querySelector('header');
        if (mainRef.current) {
          gsap.set(mainRef.current, {
            x: '0px',
            left: 0,
            scale: 1,
            borderRadius: 0,
            border: 'none',
            pointerEvents: 'auto',
            opacity: 1,
          });
        }
        if (headerDoneEl) {
          gsap.set(headerDoneEl, {
            left: 0,
            top: 0,
            x: 0,
            y: 0,
            scale: 1,
            autoAlpha: 1,
          });
        }
        setIsAbout(router.asPath === '/about');
        setIsEntering(false);
        setIsLoading(false);
        currentLenis?.scrollTo(0, { immediate: true, force: true });
        currentLenis?.start();
        currentLenis?.resize();
        ScrollTrigger.refresh();
      },
    });

    enterTimelineRef.current = tl;
    setIsEntering(true);

    const holdTime = 1.05;
    const loaderEl = document?.getElementById('loader');
    const headerEl = document?.querySelector('header');

    if (mainRef.current) {
      tl.set(mainRef.current, {
        x: '0px',
        left: 0,
        scale: 0.95,
        opacity: 1,
        borderRadius: '1.2vw',
        pointerEvents: 'auto',
      });
    }
    if (layoutRef.current) {
      tl.set(layoutRef.current, {
        height: '100%',
        opacity: 1,
      });
    }
    if (loaderEl) {
      tl.to(
        loaderEl,
        {
          yPercent: -100,
          ease: 'power3.inOut',
          duration: 0.65,
          onStart: () => {
            setIsAbout(router.asPath === '/about');
            setIsEntering(false);
          },
        },
        holdTime,
      );
    }
    if (mainRef.current) {
      tl.to(
        mainRef.current,
        {
          scale: 1,
          borderRadius: 0,
          height: 'auto',
          border: 'none',
          pointerEvents: 'auto',
          ease: 'power3.out',
          duration: 0.65,
        },
        holdTime + 0.05,
      );
    }
    if (headerEl) {
      tl.set(headerEl, { left: 0, top: 0, x: 0, y: 0, scale: 1 });
      tl.to(
        headerEl,
        {
          autoAlpha: 1,
          ease: 'power2.out',
          duration: 0.35,
        },
        holdTime + 0.35,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [introOut, router.asPath, lenis]);

  // Single-pass exit: gently scale current page down in place & fade loader in once (no double slide!)
  const handleExit = useCallback(() => {
    if (!introOut) return;
    if (enterTimelineRef.current) enterTimelineRef.current.kill();

    const currentLenis = useStore.getState().lenis;
    currentLenis?.stop();
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }

    if (isEntering === false) {
      const loaderEl = document?.getElementById('loader');
      const headerEl = document?.querySelector('header');
      const scrollbarEl = document?.getElementById('scrollbar');
      const stageEl = document?.querySelector(
        '#loader [data-transition-stage="true"]',
      );

      if (loaderEl) {
        gsap.set(loaderEl, {
          x: '0%',
          yPercent: 0,
          scale: 1,
          borderRadius: 0,
          autoAlpha: 0,
        });
      }

      if (stageEl) {
        gsap.set(stageEl, { opacity: 0, scale: 0.94, y: 10 });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setIsLoading(true);
          useStore.getState().lenis?.scrollTo(0, { immediate: true, force: true });
        },
      });

      exitTimelineRef.current = tl;

      if (scrollbarEl) {
        tl.to(
          scrollbarEl,
          {
            autoAlpha: 0,
            duration: 0.3,
            ease: 'power2.out',
          },
          menuTime,
        );
      }

      if (headerEl) {
        tl.to(
          headerEl,
          {
            autoAlpha: 0,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto',
          },
          menuTime,
        );
      }

      if (mainRef.current) {
        tl.to(
          mainRef.current,
          {
            scale: 0.94,
            borderRadius: '1.2vw',
            ease: 'power2.inOut',
            duration: 0.45,
          },
          menuTime,
        );
      }

      if (loaderEl) {
        tl.to(
          loaderEl,
          {
            autoAlpha: 1,
            ease: 'power2.inOut',
            duration: 0.42,
          },
          menuTime + 0.08,
        );
      }

      if (stageEl) {
        tl.to(
          stageEl,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.38,
            ease: 'power2.out',
          },
          menuTime + 0.16,
        );
      }
    } else {
      setIsEntering(false);
      setIsLoading(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [introOut, menuTime, isEntering, lenis]);

  return (
    <>
      <SwitchTransition>
        <ReactTransition
          key={router.asPath}
          in={false}
          unmountOnExit
          timeout={{
            enter: introOut ? 2050 : 0,
            exit: introOut ? 1150 : 0,
          }}
          onEnter={handleEnter}
          onExit={handleExit}
        >
          {children}
        </ReactTransition>
      </SwitchTransition>

      <PreFooter />
      <footer className={styles.footer}>
        <Footer />
      </footer>
    </>
  );
}

export default Layout;
