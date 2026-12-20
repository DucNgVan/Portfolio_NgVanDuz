/* eslint-disable react/no-array-index-key */
import { useEffect, useState } from 'react';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Link from 'next/link';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { TechBadge, resolveDatabaseBadges } from '@src/components/dom/TechIcons';
import clsx from 'clsx';
import styles from '@src/pages/projects/components/projectDetails/styles/projectDetails.module.scss';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function ProjectDetails({ project }) {
  const [showSchema, setShowSchema] = useState(false);
  const [lenis] = useStore(useShallow((state) => [state.lenis]));

  useEffect(() => {
    const timer = setTimeout(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
    }, 40);
    return () => clearTimeout(timer);
  }, [showSchema, lenis]);

  return (
    <div className={styles.root} style={{ '--proj-accent': project.fluidColor || '#ff6a3d' }}>
      <div className={styles.topNav}>
        <Link href="/projects" scroll={false} className={styles.backBtn}>
          ← Projects
        </Link>
        {project.isLive && (
          <span className={styles.liveBadge}>
            <i /> LIVE
          </span>
        )}
      </div>

      <div className={styles.headerBlock}>
        <h1 className={clsx('h3', styles.title)}>{project.shortTitle || project.title}</h1>
        <p className={styles.roleLine}>
          ({project.date}) · {project.role}
        </p>
      </div>

      <p className={clsx('p-l', styles.summary)}>{project.desc[0]}</p>

      {/* Visual Architecture Spec with Official Language, Stack & Database Logos */}
      <div className={styles.specList}>
        <div className={styles.specItem}>
          <span className={styles.specKey}>LANGUAGE</span>
          <div className={styles.chipRow}>
            {project.languages.map((lang) => (
              <TechBadge key={lang} label={lang} size="sm" />
            ))}
          </div>
        </div>

        <div className={styles.specItem}>
          <span className={styles.specKey}>TECH STACK</span>
          <div className={styles.chipRow}>
            {project.technologies.map((tech) => (
              <TechBadge key={tech} label={tech} size="sm" />
            ))}
          </div>
        </div>

        <div className={styles.specItem}>
          <span className={styles.specKey}>DATABASE</span>
          <div className={styles.dbBlock}>
            <div className={styles.chipRow}>
              {resolveDatabaseBadges(project.database).map((db) => (
                <TechBadge key={db.fullLabel} id={db.id} shortLabel={db.shortLabel} label={db.fullLabel} size="sm" variant="db" />
              ))}
            </div>
            <span className={styles.dbSub}>{project.database.modelType}</span>

            <button type="button" aria-expanded={showSchema} className={styles.schemaToggle} onClick={() => setShowSchema((v) => !v)}>
              {showSchema ? '− Hide Schema Notes' : '+ Schema & Engineering'}
            </button>

            {showSchema && (
              <ul className={styles.schemaNotes}>
                {project.database.schemaHighlights.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className={styles.metricsRow}>
        {(project.metrics || []).map((m, idx) => (
          <div key={idx} className={styles.metric}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>

      {/* Action Links */}
      <div className={styles.ctaGroup}>
        {project.isLive && project.liveLink && <ButtonLink target href={project.liveLink} label="VISIT LIVE SITE" />}
        {project.repoLink && <ButtonLink target href={project.repoLink} label="GITHUB REPO" />}
      </div>
    </div>
  );
}

export default ProjectDetails;
