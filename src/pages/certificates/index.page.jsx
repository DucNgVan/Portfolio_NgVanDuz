/* eslint-disable react/no-array-index-key */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import { useEffect, useMemo, useRef, useState } from 'react';
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import CustomHead from '@src/components/dom/CustomHead';
import Image from 'next/image';
import certificates from '@src/constants/certificates';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from './certificates.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

const seo = {
  title: 'Nguyen Van Duc — Certificates & Honors',
  description:
    'Gallery timeline of academic honors, Hospital 199 healthcare innovation awards, GNews Club Presidency, and computing peer mentorship.',
  keywords: [
    'Nguyen Van Duc Certificates',
    'Greenwich Top 3 Student',
    'Best Student COMP1643',
    'Impact Innovation Bootcamp 2025',
  ],
};

const GROUPS = [
  { id: 'ALL', label: 'All (07)' },
  { id: 'Academic', label: 'Academic' },
  { id: 'Innovation', label: 'Healthcare Sprint' },
  { id: 'Leadership', label: 'Leadership & Mentor' },
];

function CertificatesPage() {
  const isMobile = useIsMobile();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));
  const [selectedGroup, setSelectedGroup] = useState('ALL');
  const [zoomCert, setZoomCert] = useState(null);
  const galleryRef = useRef(null);

  const filtered = useMemo(() => {
    const list =
      selectedGroup === 'ALL'
        ? certificates
        : certificates.filter((c) => c.filterGroup === selectedGroup);
    return [...list].sort((a, b) => (b.sortOrder || 0) - (a.sortOrder || 0));
  }, [selectedGroup]);

  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile || !galleryRef.current) return undefined;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('[data-cert-row]', galleryRef.current);
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 40, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 90%',
              end: 'top 55%',
              scrub: true,
              scroller: document?.querySelector('main'),
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }, galleryRef);

    return () => ctx.kill();
  }, [isLoading, isMobile, filtered]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomCert(null);
    };
    if (zoomCert) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomCert]);

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.root, 'layout-block-inner')}>
        <header className={styles.header}>
          <div className={styles.titleRow}>
            <h1 className="h1">
              <AppearByWords>Certificates</AppearByWords>
            </h1>

            <div className={styles.filterBar}>
              {GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={clsx(
                    styles.filterPill,
                    selectedGroup === g.id && styles.filterPillActive,
                  )}
                  onClick={() => setSelectedGroup(g.id)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div ref={galleryRef} className={styles.exhibitionStack}>
          {filtered.map((cert, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={cert.id}
                data-cert-row
                className={clsx(
                  styles.certFeatureRow,
                  isReversed && styles.rowReversed,
                )}
              >
                {/* Museum Passe-Partout Print Frame */}
                <div
                  className={styles.frameCol}
                  onClick={() => setZoomCert(cert)}
                >
                  <div className={styles.matOuter}>
                    <div className={styles.matTopBar}>
                      <span>NO. 0{index + 1}</span>
                      <span>{cert.year}</span>
                    </div>

                    <div className={styles.sheetBox}>
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="(max-width: 812px) 92vw, 46vw"
                      />
                    </div>

                    <div className={styles.matFootBar}>
                      <span>{cert.decision}</span>
                      <span className={styles.inspectHint}>Zoom ↗</span>
                    </div>
                  </div>
                </div>

                {/* Editorial Story Column */}
                <div className={styles.storyCol}>
                  <div className={styles.metaTop}>
                    <span className={styles.dateLabel}>{cert.date}</span>
                    <span className={styles.badgePill}>
                      {cert.milestoneBadge}
                    </span>
                  </div>

                  <h2 className="h3">{cert.shortTitle}</h2>

                  <div className={styles.issuerAndRole}>
                    <span>{cert.issuer}</span>
                    <span className={styles.dot}>·</span>
                    <strong className={styles.roleText}>{cert.role}</strong>
                  </div>

                  <p className={styles.leadStatement}>{cert.earnedFor}</p>

                  <div className={styles.contributionsList}>
                    {cert.activities.map((item, idx) => (
                      <div key={idx} className={styles.contribRow}>
                        <span className={styles.num}>0{idx + 1}</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {cert.confidentialNote && (
                    <p className={styles.ndaFootnote}>
                      {cert.confidentialNote}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {zoomCert && (
          <div
            className={styles.zoomBackdrop}
            onClick={() => setZoomCert(null)}
          >
            <div
              className={styles.zoomModal}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.closeZoom}
                onClick={() => setZoomCert(null)}
                aria-label="Close certificate scan"
              >
                ✕
              </button>
              <div className={styles.zoomCanvas}>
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
      </section>
    </>
  );
}

export default CertificatesPage;
