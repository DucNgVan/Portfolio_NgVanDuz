/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import { useEffect, useRef, useState } from 'react';
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import Arrow from '@src/components/imageComponents/Arrow';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import certificates from '@src/constants/certificates';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/clients/styles/clients.module.scss';

function Clients() {
  // Showcase the 6 distinct honors (excluding duplicate participation cert on home, full 7 on /certificates)
  const homeCerts = certificates.filter((c) => c.id !== 'cert-bootcamp-bv199');
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomCert, setZoomCert] = useState(null);
  const stageContentRef = useRef(null);

  const activeCert = homeCerts[activeIndex] || homeCerts[0];

  useEffect(() => {
    if (!stageContentRef.current) return;
    gsap.fromTo(
      stageContentRef.current,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out', overwrite: true },
    );
  }, [activeIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomCert(null);
    };
    if (zoomCert) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomCert]);

  return (
    <>
      <section
        id="honors"
        data-section="honors"
        className={clsx(styles.root, 'layout-block-inner')}
      >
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
          <div className={styles.selectorList} role="tablist">
            {homeCerts.map((cert, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={clsx(
                    styles.selectorRow,
                    isSelected && styles.selectorActive,
                  )}
                >
                  <span className={styles.rowNum}>0{idx + 1}</span>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>{cert.shortTitle}</span>
                    <span className={styles.rowSub}>
                      {cert.year} · {cert.role}
                    </span>
                  </div>
                  <span className={styles.rowBadge}>{cert.milestoneBadge}</span>
                  <span className={styles.rowArrow}>
                    <Arrow className={styles.arrowIcon} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Gallery Print Frame & Concise Story */}
          <div className={styles.stageCard}>
            <div ref={stageContentRef} className={styles.stageInner}>
              <div className={styles.stageTopMeta}>
                <span className={styles.issuerText}>{activeCert.issuer}</span>
                <span className={styles.decisionCode}>
                  {activeCert.decision}
                </span>
              </div>

              <div
                className={styles.printMat}
                onClick={() => setZoomCert(activeCert)}
              >
                <div className={styles.printSheet}>
                  <Image
                    src={activeCert.image}
                    alt={activeCert.title}
                    fill
                    sizes="(max-width: 812px) 92vw, 44vw"
                  />
                </div>
                <span className={styles.zoomChip}>Zoom ↗</span>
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

                {activeCert.confidentialNote && (
                  <p className={styles.ndaNote}>
                    {activeCert.confidentialNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.ctaRow}>
          <ButtonLink
            href="/certificates"
            label={`VIEW ALL ${certificates.length} CERTIFICATES`}
          />
        </div>
      </section>

      {zoomCert && (
        <div className={styles.zoomBackdrop} onClick={() => setZoomCert(null)}>
          <div
            className={styles.zoomDialog}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setZoomCert(null)}
              aria-label="Close preview"
            >
              ✕
            </button>
            <div className={styles.zoomImgWrap}>
              <Image
                src={zoomCert.image}
                alt={zoomCert.title}
                fill
                sizes="100vw"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Clients;
