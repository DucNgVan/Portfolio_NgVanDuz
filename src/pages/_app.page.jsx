/* eslint-disable react/jsx-props-no-spreading */

import '@src/styles/global.scss';
import '@src/styles/global.css';

import * as THREE from 'three';

import { useEffect, useMemo, useRef } from 'react';

import { Analytics } from '@vercel/analytics/react';
import ContactModal from '@src/components/dom/contactModal/ContactModal';
import Background from '@src/components/canvas/background/Index';
import { Canvas, useThree } from '@react-three/fiber';
import { EffectComposer } from '@react-three/postprocessing';
import Fluid from '@src/components/canvas/fluid/Fluid';
import Layout from '@src/components/dom/Layout';
import Lenis from 'lenis';
import Loader from '@src/components/dom/Loader';
import Navbar from '@src/components/dom/navbar/Index';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Scrollbar from '@src/components/dom/Scrollbar';
import Tempus from '@darkroom.engineering/tempus';
import { View } from '@react-three/drei';
import { gsap } from 'gsap';
import styles from '@src/pages/app.module.scss';
import useFoucFix from '@src/hooks/useFoucFix';
import { useFrame } from '@darkroom.engineering/hamo';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import useScroll from '@src/hooks/useScroll';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useTracker } from '@src/hooks/useTracker';

if (typeof window !== 'undefined') {
  gsap.defaults({ ease: 'none' });
  gsap.registerPlugin(ScrollTrigger);

  gsap.ticker.lagSmoothing(0);
  gsap.ticker.remove(gsap.updateRoot);
  Tempus?.add((time) => {
    gsap.updateRoot(time / 1000);
  }, 0);

  window.scrollTo(0, 0);
  window.history.scrollRestoration = 'manual';
  ScrollTrigger.clearScrollMemory(window.history.scrollRestoration);
}

function CanvasColorSpace({ isAbout }) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    gl.outputColorSpace = isAbout === false ? THREE.LinearSRGBColorSpace : THREE.SRGBColorSpace;
  }, [gl, isAbout]);
  return null;
}

function FluidComposer({ fluidColor, mainRef }) {
  const size = useThree((state) => state.size);
  if (!size.width || !size.height) return null;
  return (
    <EffectComposer>
      <Fluid fluidColor={fluidColor} mainRef={mainRef} />
    </EffectComposer>
  );
}

function MyApp({ Component, pageProps, router }) {
  useTracker();

  const [lenis, setLenis, fluidColor, isAbout, isLoading, isMenuOpen] = useStore(
    useShallow((state) => [state.lenis, state.setLenis, state.fluidColor, state.isAbout, state.isLoading, state.isMenuOpen]),
  );

  const mainRef = useRef();
  const mainContainerRef = useRef();
  const layoutRef = useRef();
  const isAdminRoute = Boolean(router?.pathname?.startsWith('/admin'));

  useFoucFix();
  useScroll(() => ScrollTrigger.update());

  useIsomorphicLayoutEffect(() => {
    if (typeof document === 'undefined') return undefined;
    if (isAdminRoute) {
      document.documentElement.classList.add('admin-mode');
      document.body.classList.add('admin-mode');
    } else {
      document.documentElement.classList.remove('admin-mode');
      document.body.classList.remove('admin-mode');
    }
    return () => {
      document.documentElement.classList.remove('admin-mode');
      document.body.classList.remove('admin-mode');
    };
  }, [isAdminRoute]);

  useIsomorphicLayoutEffect(() => {
    if (isAdminRoute) return undefined;
    // eslint-disable-next-line no-shadow
    const lenisInstance = new Lenis({
      smoothWheel: true,
      syncTouch: false,
      wrapper: mainRef.current || undefined,
      content: mainContainerRef.current || undefined,
    });

    setLenis(lenisInstance);
    lenisInstance.stop();

    return () => {
      lenisInstance.destroy();
      setLenis(null);
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (!lenis || isAdminRoute) return undefined;

    if (!isLoading && !isMenuOpen) {
      lenis.start();
      lenis.resize();
      ScrollTrigger.refresh();

      const t1 = setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 160);
      const t2 = setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 500);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    return undefined;
  }, [lenis, isAdminRoute, isLoading, isMenuOpen, router?.asPath]);

  useFrame((time) => {
    if (lenis) {
      lenis.raf(time);
    }
  }, 0);

  const domElements = useMemo(
    () => (
      <>
        <Loader />
        <div className={styles.background}>
          <Background />
        </div>
        <Scrollbar />
        <Navbar />
        <ContactModal />
        <Analytics />
      </>
    ),
    [],
  );

  const canvasElements = useMemo(
    () => (
      <Canvas
        gl={{
          pixelRatio: 0.5,
          outputColorSpace: THREE.LinearSRGBColorSpace,
        }}
        style={{ zIndex: 0 }}
        resize={{ debounce: { resize: 0, scroll: 0 }, polyfill: undefined }}
        className={styles.canvasContainer}
        dpr={[0.5, 1.5]}
      >
        <CanvasColorSpace isAbout={isAbout} />
        <View.Port />
      </Canvas>
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  if (isAdminRoute) {
    return <Component {...pageProps} />;
  }

  return (
    <div className={styles.root}>
      {domElements}
      <div ref={layoutRef} id="layout" className={styles.layout}>
        {canvasElements}
        <Canvas
          id="fluidCanvas"
          flat
          gl={{
            antialias: false,
            stencil: false,
            depth: false,
          }}
          style={{ mixBlendMode: 'difference', background: 'black' }}
          linear
          className={styles.canvasContainer}
          eventSource={mainRef.current}
          dpr={[0.5, 1]}
        >
          <FluidComposer fluidColor={fluidColor} mainRef={mainRef} />
        </Canvas>
        <main ref={mainRef} className={styles.main}>
          <div ref={mainContainerRef} id="mainContainer" className={styles.mainContainer}>
            <Layout layoutRef={layoutRef} mainRef={mainRef} router={router}>
              <Component {...pageProps} />
            </Layout>
          </div>
        </main>
      </div>
    </div>
  );
}

export default MyApp;
