import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { useCallback, useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import styles from './aboutBento.module.scss';

const ARCH_LAYERS = [
  {
    id: 'frontend',
    tab: 'Frontend & 3D',
    accent: '#0ea5e9',
    activeNode: 0,
    stack: ['Next.js 14', 'React 18', 'Three.js / WebGL', 'Vue 3', 'TypeScript', 'GSAP'],
    proof: 'Built 360° snap-to-mesh 3D studio at Nét Studio & smooth 60 FPS reactive interfaces.',
  },
  {
    id: 'backend',
    tab: 'Backend & 3NF',
    accent: '#6366f1',
    activeNode: 1,
    stack: ['Node.js', 'Express REST', 'PostgreSQL 16 (3NF)', 'MongoDB', 'Redis 7', 'JWT / RBAC'],
    proof: 'Modeled 28 normalized ACID tables in Nomadix & cut API latency 45% via Redis caching.',
  },
  {
    id: 'ops',
    tab: 'Mobile & Cloud',
    accent: '#10b981',
    activeNode: 2,
    stack: ['Android Java', 'React Native', 'Firebase', 'Docker Compose', 'SharePoint', 'Power Automate'],
    proof: 'Sub-5m offline GPS tracking in M-Hike & automated Vava Da Nang workflows (-40% admin time).',
  },
];

const IMPACT_ROWS = [
  {
    tag: '2025 · 2ND PRIZE',
    title: 'Hospital 199 Healthcare Sprint',
    role: 'Sole Developer · Smart Clinical & AI Triage MVP',
  },
  {
    tag: '2024 · PRESIDENT',
    title: 'Greenwich Newspaper Club (GNews)',
    role: 'Chủ nhiệm CLB · Media Strategy, HR & Co-Branded Ops',
  },
  {
    tag: '2024–26 · MENTOR',
    title: 'Vava Da Nang CMS & GPM Peer Mentor',
    role: 'SharePoint Lead (#1 Score) & 1-on-1 Computing Mentor',
  },
];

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
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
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
  const activeLayer = ARCH_LAYERS[activeLayerIdx] || ARCH_LAYERS[0];

  return (
    <div className={styles.bentoGrid} data-theme={mounted ? theme : 'server'} suppressHydrationWarning>
      {/* ===== CARD 01: PORTRAIT DOSSIER (AUTO LIGHT/DARK + DIRECT STUDIO SWITCH) ===== */}
      <article className={clsx(styles.card, styles.portraitCard)}>
        <div className={styles.portraitBackdrop} aria-hidden="true" />

        <div className={styles.cardHeaderOverlay}>
          <span className={styles.cardIndex}>01 // IDENTITY</span>
          <button
            type="button"
            className={styles.themeChip}
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            aria-pressed={isDark}
            suppressHydrationWarning
          >
            <span className={styles.themeChipDot} aria-hidden="true" />
            <span suppressHydrationWarning>{isDark ? 'RIM · DARK' : '5600K · LIGHT'}</span>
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

      {/* ===== CARD 02: INTERACTIVE SYSTEM ARCHITECTURE MATRIX ===== */}
      <article className={clsx(styles.card, styles.archCard)} style={{ '--layer-accent': activeLayer.accent }}>
        <div className={styles.cardTopRow}>
          <span className={styles.cardIndex}>02 // ARCHITECTURE STACK</span>
          <div className={styles.layerTabs} role="tablist" aria-label="Engineering architecture layers">
            {ARCH_LAYERS.map((layer, idx) => {
              const selected = idx === activeLayerIdx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={clsx(styles.layerTab, selected && styles.layerTabActive)}
                  onClick={() => setActiveLayerIdx(idx)}
                  onMouseEnter={() => setActiveLayerIdx(idx)}
                >
                  {layer.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3-Node Pipeline Diagram */}
        <div className={styles.pipelineDiagram} aria-hidden="true">
          <div className={clsx(styles.pipeNode, activeLayer.activeNode === 0 && styles.pipeNodeActive)}>
            <span className={styles.pipeNodeCode}>L1 · CLIENT</span>
            <strong>3D &amp; Web UI</strong>
          </div>

          <div className={styles.pipeConnector}>
            <svg viewBox="0 0 64 16" fill="none" className={styles.pipeSvg}>
              <line x1="2" y1="8" x2="60" y2="8" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
              <path d="M55 4L61 8L55 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className={clsx(styles.pipeNode, activeLayer.activeNode === 1 && styles.pipeNodeActive)}>
            <span className={styles.pipeNodeCode}>L2 · CORE</span>
            <strong>API &amp; 3NF DB</strong>
          </div>

          <div className={styles.pipeConnector}>
            <svg viewBox="0 0 64 16" fill="none" className={styles.pipeSvg}>
              <line x1="2" y1="8" x2="60" y2="8" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
              <path d="M55 4L61 8L55 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className={clsx(styles.pipeNode, activeLayer.activeNode === 2 && styles.pipeNodeActive)}>
            <span className={styles.pipeNodeCode}>L3 · EDGE</span>
            <strong>Mobile &amp; Ops</strong>
          </div>
        </div>

        <div className={styles.chipCluster}>
          {activeLayer.stack.map((tech) => (
            <span key={tech} className={styles.techChip}>
              {tech}
            </span>
          ))}
        </div>

        <p className={styles.layerProof}>{activeLayer.proof}</p>
      </article>

      {/* ===== CARD 03: DA NANG LIVE TELEMETRY & INTERNSHIP RADAR ===== */}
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
            <span className={styles.clockCoords}>16°02&apos;N · 108°12&apos;E</span>
          </div>
        </div>

        <div className={styles.roleTrackRow}>
          <span>FRONTEND</span>
          <span>·</span>
          <span>BACKEND</span>
          <span>·</span>
          <span>FULL-STACK</span>
        </div>
      </article>

      {/* ===== CARD 04: ACADEMIC STANDING ===== */}
      <article className={clsx(styles.card, styles.eduCard)}>
        <span className={styles.cardIndex}>04 // EDUCATION</span>

        <div className={styles.eduMain}>
          <span className={styles.eduDegree}>B.Sc. (Hons) Computing</span>
          <h3 className={styles.eduSchool}>University of Greenwich</h3>
          <span className={styles.eduCampus}>Vietnam · Da Nang Campus (Final Year)</span>
        </div>

        <div className={styles.eduBadges}>
          <span className={styles.eduPill}>Top 3 Cohort GPA</span>
          <span className={styles.eduPill}>#1 Score COMP1643</span>
        </div>
      </article>

      {/* ===== CARD 05: LEADERSHIP & REAL-WORLD FIELD IMPACT ===== */}
      <article className={clsx(styles.card, styles.impactCard)}>
        <div className={styles.cardTopRow}>
          <span className={styles.cardIndex}>05 // LEADERSHIP &amp; FIELD IMPACT</span>
          <Link href="/certificates" className={styles.certLink}>
            <span>7 CERTIFICATES</span>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className={styles.impactList}>
          {IMPACT_ROWS.map((row) => (
            <div key={row.tag} className={styles.impactItem}>
              <span className={styles.impactTag}>{row.tag}</span>
              <div className={styles.impactBody}>
                <strong className={styles.impactTitle}>{row.title}</strong>
                <span className={styles.impactRole}>{row.role}</span>
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
