/* eslint-disable react/no-array-index-key */
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import styles from '@src/pages/projects/components/projectsImages/styles/projectImages.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function ProjectImages({ project }) {
  const isMobile = useIsMobile();
  const [isLoading, lenis] = useStore(useShallow((state) => [state.isLoading, state.lenis]));
  const [zoomedImg, setZoomedImg] = useState(null);
  const rootRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const closeZoom = useCallback(() => {
    setZoomedImg(null);
    setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 30);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile || !rootRef.current) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('[data-gallery-card]', rootRef.current);
      cards.forEach((card) => {
        const inner = card.querySelector('[data-gallery-inner]');
        gsap.fromTo(
          card,
          { y: 48, opacity: 0.75 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 55%',
              scrub: true,
              scroller: document?.querySelector('main'),
              invalidateOnRefresh: true,
            },
          },
        );
        if (inner) {
          gsap.fromTo(
            inner,
            { yPercent: -2.5, scale: 1.03 },
            {
              yPercent: 2.5,
              scale: 1.03,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    }, rootRef);

    return () => ctx.kill();
  }, [isLoading, isMobile, project.id]);

  useEffect(() => {
    if (!zoomedImg) return undefined;
    lenis?.stop();
    const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 40);
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeZoom();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKey);
      lenis?.start();
    };
  }, [zoomedImg, lenis, closeZoom]);

  return (
    <div ref={rootRef} className={styles.galleryRoot}>
      {project.images.map((item, index) => (
        <figure key={`${project.id}-img-${index}`} data-gallery-card className={styles.shotCard}>
          <div
            role="button"
            tabIndex={0}
            aria-label={`View fullscreen: ${item.caption || `${project.title} ${index + 1}`}`}
            className={styles.shotViewport}
            onClick={(e) => {
              lastTriggerRef.current = e.currentTarget;
              setZoomedImg(item);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                lastTriggerRef.current = e.currentTarget;
                setZoomedImg(item);
              }
            }}
          >
            <div data-gallery-inner className={styles.shotInner}>
              <Image sizes="(max-width: 812px) 95vw, 60vw" src={item.src} fill alt={item.caption || `${project.title} ${index + 1}`} />
            </div>
          </div>

          {item.caption && (
            <figcaption className={styles.shotCaption}>
              <span>0{index + 1}</span>
              <span>{item.caption}</span>
            </figcaption>
          )}
        </figure>
      ))}

      {zoomedImg && (
        <div
          data-lenis-prevent
          role="presentation"
          className={styles.lightboxBackdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeZoom();
          }}
        >
          <div role="dialog" aria-modal="true" aria-label={zoomedImg.caption || project.title} className={styles.lightboxModal}>
            <button ref={closeBtnRef} type="button" className={styles.closeBtn} onClick={closeZoom} aria-label="Close fullscreen preview">
              <span aria-hidden="true">✕</span>
            </button>
            <div className={styles.lightboxImg}>
              <Image src={zoomedImg.src} alt={zoomedImg.caption || project.title} fill sizes="100vw" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectImages;
