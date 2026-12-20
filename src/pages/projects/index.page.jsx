/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-return-assign */
import { useEffect, useMemo, useRef, useState } from 'react';
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import CustomHead from '@src/components/dom/CustomHead';
import Image from 'next/image';
import Link from 'next/link';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { TechBadge, resolveDatabaseBadges } from '@src/components/dom/TechIcons';
import clsx from 'clsx';
import { gsap } from 'gsap';
import projects from '@src/constants/projects';
import styles from '@src/pages/projects/projects.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

const seo = {
  title: 'Nguyen Van Duc — Selected Projects',
  description: 'Selected software engineering works spanning 3D WebGL, polyglot PostgreSQL/MongoDB/Redis backends, MEVN SPAs, and mobile apps.',
  keywords: ['DUCNGVAN Projects', 'Nguyen Van Duc Portfolio', 'Three.js Next.js', 'PostgreSQL 3NF Backend'],
};

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'web3d', label: '3D Web' },
  { id: 'backend', label: 'Backend & DB' },
  { id: 'fullstack', label: 'MEVN' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'enterprise', label: 'Enterprise' },
];

function Page() {
  const isMobile = useIsMobile();
  const [isLoading, lenis] = useStore(useShallow((state) => [state.isLoading, state.lenis]));
  const [activeFilter, setActiveFilter] = useState('all');

  const listRef = useRef(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.filterCategory === activeFilter);
  }, [activeFilter]);

  // Smooth GSAP parallax + clip reveal on project visuals
  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile || !listRef.current) return undefined;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('[data-proj-row]', listRef.current);
      items.forEach((row) => {
        const frame = row.querySelector('[data-proj-frame]');
        const innerImg = row.querySelector('[data-proj-img]');

        if (frame) {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(8% 4% 8% 4% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 85%',
                end: 'top 35%',
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            },
          );
        }

        if (innerImg) {
          gsap.fromTo(
            innerImg,
            { yPercent: -2.5, scale: 1.03 },
            {
              yPercent: 2.5,
              scale: 1.03,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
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
    }, listRef);

    return () => ctx.kill();
  }, [isLoading, isMobile, visibleProjects]);

  useEffect(() => {
    if (isLoading) return undefined;
    const timer = setTimeout(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
    }, 60);
    return () => clearTimeout(timer);
  }, [activeFilter, isLoading, lenis]);

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.root, 'layout-block-inner')}>
        <header className={styles.header}>
          <div className={styles.topRow}>
            <div>
              <span className={styles.telemetryEyebrow}>INDEX // 0{projects.length} ENGINEERED SYSTEMS · 3D WEB · POLYGLOT DB · MOBILE</span>
              <h1 className="h1">
                <AppearByWords>All Projects</AppearByWords>
              </h1>
            </div>

            <div className={styles.filterPills} role="group" aria-label="Filter projects by category">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" aria-pressed={activeFilter === f.id} className={clsx(styles.pill, activeFilter === f.id && styles.pillActive)} onClick={() => setActiveFilter(f.id)}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div ref={listRef} className={styles.showcaseList}>
          {visibleProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article key={project.id} data-proj-row className={clsx(styles.projectRow, isReversed && styles.rowReversed)} style={{ '--proj-accent': project.fluidColor || '#ff6a3d' }}>
                {/* Cinematic Parallax Visual */}
                <Link href={project.link} scroll={false} aria-label={`View ${project.title}`} className={styles.visualLink}>
                  <div data-proj-frame className={styles.parallaxFrame}>
                    <div data-proj-img className={styles.parallaxInner}>
                      <Image src={project.img} alt={project.title} fill sizes="(max-width: 812px) 94vw, 56vw" />
                    </div>
                  </div>
                </Link>

                {/* Minimal Architectural Info */}
                <div className={styles.infoCol}>
                  <div className={styles.indexHeader}>
                    <span className={styles.strokeNum}>{project.indexCode}</span>
                    <div className={styles.metaBadges}>
                      <span>{project.date}</span>
                      {project.isLive ? (
                        <span className={styles.liveTag}>
                          <i /> LIVE
                        </span>
                      ) : (
                        <span className={styles.repoTag}>OPEN SOURCE</span>
                      )}
                    </div>
                  </div>

                  <Link href={project.link} scroll={false} className={styles.titleLink}>
                    <h2 className="h3">{project.title}</h2>
                  </Link>

                  <p className={clsx('p-l', styles.tagline)}>{project.tagline}</p>

                  {/* Visual Language · Stack · Database Logo Chips */}
                  <div className={styles.specLines}>
                    <div className={styles.specLine}>
                      <span className={styles.sKey}>LANGUAGE</span>
                      <div className={styles.chipRow}>
                        {project.languages.map((lang) => (
                          <TechBadge key={lang} label={lang} size="sm" />
                        ))}
                      </div>
                    </div>
                    <div className={styles.specLine}>
                      <span className={styles.sKey}>STACK</span>
                      <div className={styles.chipRow}>
                        {project.technologies.map((tech) => (
                          <TechBadge key={tech} label={tech} size="sm" />
                        ))}
                      </div>
                    </div>
                    <div className={clsx(styles.specLine, styles.dbSpecLine)}>
                      <span className={styles.sKey}>DATABASE</span>
                      <div className={styles.chipRow}>
                        {resolveDatabaseBadges(project.database).map((db) => (
                          <TechBadge key={db.fullLabel} id={db.id} shortLabel={db.shortLabel} label={db.fullLabel} size="sm" variant="db" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className={styles.linksRow}>
                    <Link href={project.link} scroll={false} className={styles.primaryLink}>
                      Case Study →
                    </Link>

                    {project.isLive && project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className={styles.secondaryLink}>
                        Live Site ↗
                      </a>
                    )}

                    {project.repoLink && (
                      <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className={styles.secondaryLink}>
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Page;
