import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { useCallback, useEffect, useState } from 'react';
import { TechIcon } from '@src/components/dom/TechIcons';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import styles from './aboutBento.module.scss';

const SKILL_TRACKS = [
  {
    id: 'frontend',
    tab: 'Frontend & 3D',
    accent: '#0ea5e9',
    accentSoft: 'rgba(14, 165, 233, 0.14)',
    summary: 'Interactive web interfaces & smooth 60 FPS 3D product experiences.',
    projectLink: '/projects/project1',
    projectName: 'Nét Studio',
    metric: '60 FPS 3D',
    outcome: 'Built a 360° interactive 3D bag customizer with live storefront checkout.',
    tools: [
      { id: 'nextjs', name: 'Next.js 14', role: 'Web App' },
      { id: 'react', name: 'React 18', role: 'UI Engine' },
      { id: 'threejs', name: 'Three.js', role: '3D WebGL' },
      { id: 'typescript', name: 'TypeScript', role: 'Type Safe' },
      { id: 'vue', name: 'Vue.js 3', role: 'SPA UI' },
      { id: 'gsap', name: 'GSAP', role: 'Motion' },
    ],
  },
  {
    id: 'backend',
    tab: 'Backend & Data',
    accent: '#6366f1',
    accentSoft: 'rgba(99, 102, 241, 0.16)',
    summary: 'Clean REST APIs, structured SQL & NoSQL databases, and fast caching.',
    projectLink: '/projects/project2',
    projectName: 'Nomadix',
    metric: '-45% Latency',
    outcome: 'Unified 28 SQL tables, MongoDB itineraries & Redis cache in Docker.',
    tools: [
      { id: 'nodejs', name: 'Node.js', role: 'Runtime' },
      { id: 'express', name: 'Express', role: 'REST API' },
      { id: 'postgresql', name: 'PostgreSQL', role: 'SQL DB' },
      { id: 'mongodb', name: 'MongoDB', role: 'NoSQL DB' },
      { id: 'redis', name: 'Redis 7', role: 'Fast Cache' },
      { id: 'docker', name: 'Docker', role: 'Containers' },
    ],
  },
  {
    id: 'mobile',
    tab: 'Mobile & Cloud',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.15)',
    summary: 'Offline-ready GPS mobile apps & automated enterprise portals.',
    projectLink: '/projects/project5',
    projectName: 'M-Hike',
    metric: '< 5m GPS',
    outcome: 'Shipped dual Android/RN trail tracker & cut Vava CMS admin work by 40%.',
    tools: [
      { id: 'java', name: 'Java', role: 'Native Code' },
      { id: 'android', name: 'Android SDK', role: 'Mobile App' },
      { id: 'reactnative', name: 'React Native', role: 'Cross-App' },
      { id: 'firebase', name: 'Firebase', role: 'Live Cloud' },
      { id: 'mapbox', name: 'Mapbox', role: 'GPS Maps' },
      { id: 'sharepoint', name: 'SharePoint', role: 'Enterprise' },
    ],
  },
];

const IMPACT_ROWS = [
  {
    id: 'hospital',
    year: '2025',
    badge: '2ND PRIZE',
    accent: '#f59e0b',
    title: 'Hospital 199 Healthcare Sprint',
    role: 'Sole Developer · Smart Clinical & AI Triage MVP',
  },
  {
    id: 'gnews',
    year: '2024',
    badge: 'PRESIDENT',
    accent: '#0ea5e9',
    title: 'Greenwich Newspaper Club (GNews)',
    role: 'Led club media strategy, student HR & co-branded events',
  },
  {
    id: 'mentor',
    year: '2024–26',
    badge: '#1 & MENTOR',
    accent: '#10b981',
    title: 'Vava Da Nang CMS & IT Peer Mentor',
    role: 'Top cohort SharePoint build (#1 COMP1643) & 1-on-1 mentoring',
  },
];

function ImpactIcon({ id }) {
  if (id === 'hospital') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 4H16V9C16 11.2 14.2 13 12 13C9.8 13 8 11.2 8 9V4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 6H5C5 8.5 6.2 10 8 10M16 6H19C19 8.5 17.8 10 16 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M12 13V17M8.5 20H15.5M10 17H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'gnews') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6.5C4 5.4 4.9 4.5 6 4.5H15.5L20 9V17.5C20 18.6 19.1 19.5 18 19.5H6C4.9 19.5 4 18.6 4 17.5V6.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 10H14M8 14H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 18.5C4 15.8 6.2 14 9 14C11.8 14 14 15.8 14 18.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15.5 9.5L17.2 11.2L20.5 7.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function formatDaNangTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch (e) {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  }
}

export default function AboutBento() {
  const [setFluidColor] = useStore(useShallow((state) => [state.setFluidColor]));
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [clock, setClock] = useState('00:00:00');

  useEffect(() => {
    setMounted(true);
    const readTheme = () => {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'dark' || attr === 'light') return attr;
      try {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch (e) {
        // Ignore storage error
      }
      return 'light';
    };

    setTheme(readTheme());
    setClock(formatDaNangTime());

    const timer = setInterval(() => {
      setClock(formatDaNangTime());
    }, 1000);

    const observer = new MutationObserver(() => {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'dark' || current === 'light') {
        setTheme(current);
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    setFluidColor(next === 'dark' ? '#ff6a3d' : '#d7d7d4');
    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      // Ignore private mode quota error
    }
  }, [theme, setFluidColor]);

  const isDark = mounted && theme === 'dark';
  const activeTrack = SKILL_TRACKS[activeTrackIdx] || SKILL_TRACKS[0];

  return (
    <div className={styles.bentoGrid} data-theme={mounted ? theme : 'server'} suppressHydrationWarning>
      {/* ===== CARD 01: PORTRAIT DOSSIER ===== */}
      <article className={clsx(styles.card, styles.portraitCard)}>
        <div className={styles.portraitBackdrop} aria-hidden="true" />

        <div className={styles.cardHeaderOverlay}>
          <span className={styles.cardIndex}>01 // PROFILE</span>
          <button
            type="button"
            className={styles.themeChip}
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            aria-pressed={isDark}
            suppressHydrationWarning
          >
            <span className={styles.themeChipDot} aria-hidden="true" />
            <span suppressHydrationWarning>{isDark ? 'DARK MODE' : 'LIGHT MODE'}</span>
          </button>
        </div>

        <div className={styles.portraitStage}>
          <Image
            src="/hero/studio-dark.webp"
            alt="Nguyen Van Duc — Dark mode studio portrait"
            width={1260}
            height={1750}
            unoptimized
            draggable={false}
            className={clsx(styles.portraitImg, styles.portraitDark)}
          />
          <Image
            src="/hero/studio-light.webp"
            alt="Nguyen Van Duc — Light mode studio portrait"
            width={1260}
            height={1750}
            unoptimized
            draggable={false}
            className={clsx(styles.portraitImg, styles.portraitLight)}
          />
        </div>

        <div className={styles.portraitFooter}>
          <div className={styles.portraitNameBlock}>
            <span className={styles.portraitRole}>SOFTWARE ENGINEER</span>
            <h3 className={styles.portraitName}>Nguyen Van Duc</h3>
          </div>
          <span className={styles.portraitId}>GKD2300025</span>
        </div>
      </article>

      {/* ===== CARD 02: VISUAL TECH STACK & REAL PROJECT PROOF ===== */}
      <article
        className={clsx(styles.card, styles.stackCard)}
        style={{
          '--layer-accent': activeTrack.accent,
          '--layer-accent-soft': activeTrack.accentSoft,
        }}
      >
        <div className={styles.cardTopRow}>
          <span className={styles.cardIndex}>02 // WHAT I BUILD</span>
          <div className={styles.layerTabs} role="tablist" aria-label="Core skill tracks">
            {SKILL_TRACKS.map((track, idx) => {
              const selected = idx === activeTrackIdx;
              return (
                <button
                  key={track.id}
                  id={`bento-tab-${track.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="bento-stack-panel"
                  className={clsx(styles.layerTab, selected && styles.layerTabActive)}
                  onClick={() => setActiveTrackIdx(idx)}
                >
                  {track.tab}
                </button>
              );
            })}
          </div>
        </div>

        <p className={styles.trackSummary}>{activeTrack.summary}</p>

        {/* Visual Logo Grid — Immediately Scannable */}
        <div key={activeTrack.id} id="bento-stack-panel" className={styles.toolGrid} role="tabpanel" aria-labelledby={`bento-tab-${activeTrack.id}`}>
          {activeTrack.tools.map((tool) => (
            <div key={tool.name} className={styles.toolTile}>
              <div className={styles.toolIconWell}>
                <TechIcon id={tool.id} size={22} />
              </div>
              <div className={styles.toolMeta}>
                <strong className={styles.toolName}>{tool.name}</strong>
                <span className={styles.toolRole}>{tool.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Plain-Language Outcome Bar + Direct Case Study Link */}
        <Link href={activeTrack.projectLink} scroll={false} className={styles.outcomeBar}>
          <span className={styles.outcomeBadge}>{activeTrack.metric}</span>
          <span className={styles.outcomeText}>{activeTrack.outcome}</span>
          <span className={styles.outcomeLink}>
            {activeTrack.projectName}
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </article>

      {/* ===== CARD 03: LIVE AVAILABILITY & LOCATION ===== */}
      <article className={clsx(styles.card, styles.telemetryCard)}>
        <div className={styles.cardTopRow}>
          <span className={styles.statusBadge}>
            <i className={styles.emeraldDot} aria-hidden="true" />
            OPEN FOR INTERNSHIP
          </span>
        </div>

        <div className={styles.radarCenter}>
          <svg className={styles.radarSvg} viewBox="0 0 160 160" fill="none" aria-hidden="true">
            <circle cx="80" cy="80" r="68" stroke="currentColor" strokeWidth="1" opacity="0.12" />
            <circle cx="80" cy="80" r="46" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.18" />
            <circle cx="80" cy="80" r="24" stroke="currentColor" strokeWidth="1" opacity="0.22" />
            <line x1="12" y1="80" x2="148" y2="80" stroke="currentColor" strokeWidth="1" opacity="0.1" />
            <line x1="80" y1="12" x2="80" y2="148" stroke="currentColor" strokeWidth="1" opacity="0.1" />
          </svg>

          <div className={styles.clockBlock}>
            <span className={styles.clockLabel}>DA NANG · UTC+7</span>
            <time className={styles.clockDigits} suppressHydrationWarning>
              {mounted ? clock : '12:00:00'}
            </time>
            <span className={styles.clockCoords}>Vietnam · On-site / Remote</span>
          </div>
        </div>

        <div className={styles.roleTrackRow}>
          <span className={styles.roleTag}>Frontend</span>
          <span className={styles.roleTag}>Backend</span>
          <span className={styles.roleTag}>Full-Stack</span>
        </div>
      </article>

      {/* ===== CARD 04: EDUCATION ===== */}
      <article className={clsx(styles.card, styles.eduCard)}>
        <div className={styles.cardTopRow}>
          <span className={styles.cardIndex}>04 // EDUCATION</span>
          <span className={styles.eduIconWrap} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 4L2.5 9L12 14L21.5 9L12 4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M6 11V16.2C6 17.8 8.7 19.5 12 19.5C15.3 19.5 18 17.8 18 16.2V11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </span>
        </div>

        <div className={styles.eduMain}>
          <span className={styles.eduDegree}>B.Sc. (Hons) Computing</span>
          <h3 className={styles.eduSchool}>University of Greenwich</h3>
          <span className={styles.eduCampus}>Vietnam · Da Nang Campus · Final Year</span>
        </div>

        <div className={styles.eduStatGrid}>
          <div className={styles.eduStatBox}>
            <strong>Top 3</strong>
            <span>Cohort GPA</span>
          </div>
          <div className={styles.eduStatBox}>
            <strong>#1 Score</strong>
            <span>COMP1643 Award</span>
          </div>
        </div>
      </article>

      {/* ===== CARD 05: LEADERSHIP & REAL-WORLD IMPACT ===== */}
      <article className={clsx(styles.card, styles.impactCard)}>
        <div className={styles.cardTopRow}>
          <span className={styles.cardIndex}>05 // HIGHLIGHTS &amp; LEADERSHIP</span>
          <Link href="/certificates" className={styles.certLink}>
            <span>7 CERTIFICATES</span>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className={styles.impactList}>
          {IMPACT_ROWS.map((row) => (
            <div key={row.id} className={styles.impactItem} style={{ '--row-accent': row.accent }}>
              <div className={styles.impactIconWell} aria-hidden="true">
                <ImpactIcon id={row.id} />
              </div>

              <div className={styles.impactBody}>
                <div className={styles.impactHeader}>
                  <strong className={styles.impactTitle}>{row.title}</strong>
                  <span className={styles.impactBadge}>
                    {row.year} · {row.badge}
                  </span>
                </div>
                <span className={styles.impactRole}>{row.role}</span>
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
