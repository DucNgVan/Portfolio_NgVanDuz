/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import styles from '@src/pages/projects/components/projectsImages/styles/projectImages.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function ProjectImages({ project }) {
  const isMobile = useIsMobile();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));
  const [zoomedImg, setZoomedImg] = useState(null);
  const rootRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile || !rootRef.current) return undefined;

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
    const handleKey = (e) => {
      if (e.key === 'Escape') setZoomedImg(null);
    };
    if (zoomedImg) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomedImg]);

  return (
    <div ref={rootRef} className={styles.galleryRoot}>
      {project.images.map((item, index) => (
        <figure key={`${project.id}-img-${index}`} data-gallery-card className={styles.shotCard} onClick={() => setZoomedImg(item)}>
          <div className={styles.shotViewport}>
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
        <div className={styles.lightboxBackdrop} onClick={() => setZoomedImg(null)}>
          <div className={styles.lightboxModal} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.closeBtn} onClick={() => setZoomedImg(null)} aria-label="Close fullscreen preview">
              ✕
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
