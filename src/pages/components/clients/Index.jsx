/* eslint-disable react/no-array-index-key */
import { useCallback, useEffect, useRef, useState } from 'react';
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import Arrow from '@src/components/imageComponents/Arrow';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import certificates from '@src/constants/certificates';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/clients/styles/clients.module.scss';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Clients() {
  // Showcase the 6 distinct honors (excluding duplicate participation cert on home, full 7 on /certificates)
  const homeCerts = certificates.filter((c) => c.id !== 'cert-bootcamp-bv199');
  const [lenis] = useStore(useShallow((state) => [state.lenis]));
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomCert, setZoomCert] = useState(null);
  const stageContentRef = useRef(null);
  const tabRefs = useRef([]);
  const closeBtnRef = useRef(null);
  const zoomTriggerRef = useRef(null);

  const activeCert = homeCerts[activeIndex] || homeCerts[0];

  const closeZoom = useCallback(() => {
    setZoomCert(null);
    setTimeout(() => {
      zoomTriggerRef.current?.focus();
    }, 30);
  }, []);

  useEffect(() => {
    if (!stageContentRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    gsap.fromTo(stageContentRef.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out', overwrite: true });
  }, [activeIndex]);

  useEffect(() => {
    if (!zoomCert) return undefined;
    lenis?.stop();
    const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 40);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeZoom();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      lenis?.start();
    };
  }, [zoomCert, lenis, closeZoom]);

  const handleTabKeyDown = (e, idx) => {
    const count = homeCerts.length;
    let nextIdx = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % count;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = count - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <>
      <section id="honors" data-section="honors" className={clsx(styles.root, 'layout-block-inner')}>
        <div className={styles.headerRow}>
          <h1 className="h1">
            <AppearByWords>Honors & Awards</AppearByWords>
          </h1>
          <span className={styles.counter}>
            0{activeIndex + 1} / 0{homeCerts.length}
          </span>
        </div>

        <div className={styles.exhibitionGrid}>
          {/* Left: Minimal Interactive Award Selector */}
          <div className={styles.selectorList} role="tablist" aria-label="Honors and awards">
            {homeCerts.map((cert, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={cert.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`honor-tab-${cert.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="honor-tabpanel"
                  tabIndex={isSelected ? 0 : -1}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={clsx(styles.selectorRow, isSelected && styles.selectorActive)}
                >
                  <span className={styles.rowNum}>0{idx + 1}</span>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>{cert.shortTitle}</span>
                    <span className={styles.rowSub}>
                      {cert.year} · {cert.role}
                    </span>
                  </div>
                  <span className={styles.rowBadge}>{cert.milestoneBadge}</span>
                  <span className={styles.rowArrow} aria-hidden="true">
                    <Arrow className={styles.arrowIcon} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Gallery Print Frame & Concise Story */}
          <div id="honor-tabpanel" role="tabpanel" aria-labelledby={`honor-tab-${activeCert.id}`} className={styles.stageCard}>
            <div ref={stageContentRef} className={styles.stageInner}>
              <div className={styles.stageTopMeta}>
                <span className={styles.issuerText}>{activeCert.issuer}</span>
                <span className={styles.decisionCode}>{activeCert.decision}</span>
              </div>

              <div
                ref={zoomTriggerRef}
                role="button"
                tabIndex={0}
                aria-label={`Zoom certificate: ${activeCert.title}`}
                className={styles.printMat}
                onClick={() => setZoomCert(activeCert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setZoomCert(activeCert);
                  }
                }}
              >
                <div className={styles.printSheet}>
                  <Image src={activeCert.image} alt={activeCert.title} fill sizes="(max-width: 812px) 92vw, 44vw" />
                </div>
                <span className={styles.zoomChip} aria-hidden="true">
                  Zoom ↗
                </span>
              </div>

              <div className={styles.storyBox}>
                <div className={styles.roleLine}>
                  <span className={styles.rolePill}>{activeCert.role}</span>
                  <span className={styles.dateText}>{activeCert.date}</span>
                </div>

                <p className={styles.earnedText}>{activeCert.earnedFor}</p>

                <div className={styles.activityRows}>
                  {activeCert.activities.slice(0, 3).map((act, i) => (
                    <div key={i} className={styles.actRow}>
                      <span className={styles.actIdx}>0{i + 1}</span>
                      <span>{act}</span>
                    </div>
                  ))}
                </div>

                {activeCert.confidentialNote && <p className={styles.ndaNote}>{activeCert.confidentialNote}</p>}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.ctaRow}>
          <ButtonLink href="/certificates" label={`VIEW ALL ${certificates.length} CERTIFICATES`} />
        </div>
      </section>

      {zoomCert && (
        <div
          data-lenis-prevent
          role="presentation"
          className={styles.zoomBackdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeZoom();
          }}
        >
          <div role="dialog" aria-modal="true" aria-label={zoomCert.title} className={styles.zoomDialog}>
            <button ref={closeBtnRef} type="button" className={styles.closeBtn} onClick={closeZoom} aria-label="Close preview">
              <span aria-hidden="true">✕</span>
            </button>
            <div className={styles.zoomImgWrap}>
              <Image src={zoomCert.image} alt={zoomCert.title} fill sizes="100vw" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Clients;
