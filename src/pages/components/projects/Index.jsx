/* eslint-disable no-return-assign */
import { useRef } from 'react';
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import Arrow from '@src/components/imageComponents/Arrow';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import Link from 'next/link';
import { TechBadge, resolveDatabaseBadges } from '@src/components/dom/TechIcons';
import clsx from 'clsx';
import { gsap } from 'gsap';
import projects from '@src/constants/projects';
import styles from '@src/pages/components/projects/styles/projects.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Projects() {
  const isMobile = useIsMobile();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));
  const deckRef = useRef(null);
  const cardRefs = useRef([]);

  const featuredProjects = projects.filter((p) => p.featuredOnHome);

  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      cards.slice(0, -1).forEach((card, index) => {
        const nextCard = cards[index + 1];
        if (!nextCard) return;

        const scrim = card.querySelector('[data-card-scrim]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 88%',
            end: 'top 12%',
            scrub: true,
            scroller: document?.querySelector('main'),
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          card,
          { scale: 1, filter: 'blur(0px) brightness(1)' },
          {
            scale: 0.93 - index * 0.01,
            filter: 'blur(4px) brightness(0.68)',
            ease: 'none',
          },
          0,
        );

        if (scrim) {
          tl.fromTo(scrim, { opacity: 0 }, { opacity: 1, ease: 'none' }, 0);
        }
      });
    }, deckRef);

    return () => ctx.kill();
  }, [isLoading, isMobile]);

  return (
    <section id="projects" data-section="projects" className={clsx(styles.root, 'layout-block-inner')}>
      <div className={styles.titleRow}>
        <h1 className="h1">
          <AppearByWords>Selected Works</AppearByWords>
        </h1>
        <span className={clsx('p-l', styles.countLabel)}>(0{featuredProjects.length})</span>
      </div>

      <div ref={deckRef} className={styles.stackDeck}>
        {featuredProjects.map((project, index) => (
          <div
            key={project.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className={styles.stickyCardWrap}
            style={{
              '--card-index': index,
              '--proj-accent': project.fluidColor || '#ff6a3d',
            }}
          >
            <Link href={project.link} scroll={false} aria-label={`Explore ${project.title}`} className={styles.deckCard}>
              <span data-card-scrim className={styles.dimScrim} aria-hidden="true" />
              <span className={styles.ghostIndex} aria-hidden="true">
                0{index + 1}
              </span>
              <div className={styles.cardLeft}>
                <div className={styles.metaTop}>
                  <span className={styles.idxNum}>0{index + 1}</span>
                  <span className={styles.dot}>·</span>
                  <span className={styles.year}>{project.date}</span>
                  {project.isLive ? (
                    <span className={styles.liveChip}>
                      <i /> LIVE
                    </span>
                  ) : (
                    <span className={styles.repoChip}>GITHUB</span>
                  )}
                </div>

                <div className={styles.titleBlock}>
                  <h3 className="h3">{project.shortTitle || project.title}</h3>
                  <p className={clsx('p-l', styles.hookText)}>{project.tagline}</p>
                </div>

                {/* Visual Stack Signature with Official Language, Tech & DB Logos */}
                <div className={styles.stackSignature}>
                  <div className={styles.sigRow}>
                    <span className={styles.sigKey}>CODE</span>
                    <div className={styles.chipRow}>
                      {project.languages.map((lang) => (
                        <TechBadge key={lang} label={lang} size="sm" />
                      ))}
                    </div>
                  </div>
                  <div className={styles.sigRow}>
                    <span className={styles.sigKey}>STACK</span>
                    <div className={styles.chipRow}>
                      {project.technologies.slice(0, 5).map((tech) => (
                        <TechBadge key={tech} label={tech} size="sm" />
                      ))}
                    </div>
                  </div>
                  <div className={clsx(styles.sigRow, styles.sigDbRow)}>
                    <span className={styles.sigKey}>DB</span>
                    <div className={styles.chipRow}>
                      {resolveDatabaseBadges(project.database).map((db) => (
                        <TechBadge key={db.fullLabel} id={db.id} shortLabel={db.shortLabel} label={db.fullLabel} size="sm" variant="db" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.exploreRow}>
                  <span>Explore Case Study</span>
                  <span className={styles.circleArrow}>
                    <Arrow className={styles.arrowSvg} />
                  </span>
                </div>
              </div>

              <div className={styles.cardRight}>
                <div className={styles.visualFrame}>
                  <Image src={project.img} alt={project.title} fill sizes="(max-width: 812px) 92vw, 52vw" />
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className={styles.buttonContainer}>
        <ButtonLink href="/projects" label={`ALL PROJECTS (0${projects.length})`} />
      </div>
    </section>
  );
}

export default Projects;
