import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

const PULL_MAX = 52;
const PULL_TRIGGER = 16;

export default function DeskScene({ defaultTheme = 'light', onThemeChange, syncDocument = true }) {
  const [theme, setTheme] = useState(defaultTheme);
  const [mounted, setMounted] = useState(false);
  const [animated, setAnimated] = useState(false);
  const [flashing, setFlashing] = useState(false);
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef(null);
  const rafRef = useRef(null);
  const flashTimerRef = useRef(null);
  const tugTimerRef = useRef(null);
  const dragRef = useRef({ startY: 0, moved: 0 });

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') {
        setTheme(saved);
        if (syncDocument) {
          document.documentElement.setAttribute('data-theme', saved);
        }
        onThemeChange?.(saved);
      }
    } catch (e) {
      // Ignore storage access errors in private browsing
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      if (tugTimerRef.current) clearTimeout(tugTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [syncDocument]);

  useEffect(() => {
    if (mounted && syncDocument) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }, [theme, mounted, syncDocument]);

  const triggerFlash = useCallback(() => {
    setFlashing(true);
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    flashTimerRef.current = setTimeout(() => {
      setFlashing(false);
    }, 620);
  }, []);

  const toggle = useCallback(
    (withCordTug = false) => {
      setAnimated(true);
      triggerFlash();

      if (withCordTug) {
        setPull(26);
        if (tugTimerRef.current) clearTimeout(tugTimerRef.current);
        tugTimerRef.current = setTimeout(() => {
          setPull(0);
        }, 150);
      }

      setTheme((prev) => {
        const next = prev === 'light' ? 'dark' : 'light';
        try {
          localStorage.setItem('theme', next);
        } catch (e) {
          // Ignore storage quota / private mode error
        }
        onThemeChange?.(next);
        return next;
      });
    },
    [onThemeChange, triggerFlash],
  );

  const onCordPointerDown = (e) => {
    dragRef.current = { startY: e.clientY, moved: 0 };
    if (e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (err) {
        // Ignore pointer capture errors
      }
    }
    setDragging(true);
  };

  const onCordPointerMove = (e) => {
    if (!dragging) return;
    const dy = e.clientY - dragRef.current.startY;
    dragRef.current.moved = Math.max(dragRef.current.moved, Math.abs(dy));
    setPull(Math.min(PULL_MAX, Math.max(0, dy * 0.85)));
  };

  const onCordPointerUp = () => {
    if (!dragging) return;
    const wasTap = dragRef.current.moved < 5;
    const pulledEnough = pull >= PULL_TRIGGER;
    setDragging(false);

    if (wasTap) {
      toggle(true);
    } else {
      if (pulledEnough) toggle(false);
      setPull(0);
    }
  };

  const onCordKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(true);
    }
  };

  const onStagePointerMove = (e) => {
    if (e.pointerType === 'touch' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!stageRef.current) return;
      stageRef.current.style.setProperty('--mx', nx.toFixed(3));
      stageRef.current.style.setProperty('--my', ny.toFixed(3));
    });
  };

  const onStagePointerLeave = () => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty('--mx', '0');
    stageRef.current.style.setProperty('--my', '0');
  };

  const isDark = mounted ? theme === 'dark' : defaultTheme === 'dark';
  const pullRatio = Math.min(1, pull / PULL_MAX);

  return (
    <div
      ref={stageRef}
      className={`dsk${animated ? ' is-animated' : ''}${flashing ? ' is-flashing' : ''}`}
      data-theme={mounted ? theme : 'server'}
      style={{
        '--pull-px': `${pull.toFixed(1)}px`,
        '--pull-ratio': pullRatio.toFixed(3),
      }}
      onPointerMove={onStagePointerMove}
      onPointerLeave={onStagePointerLeave}
      suppressHydrationWarning
    >
      {/* ===== BASE LAYER: DARK STUDIO RIM-LIGHT SCENE ===== */}
      <div className="dsk__scene dsk__scene--dark" aria-hidden={mounted ? !isDark : undefined}>
        <div className="dsk__cyclorama dsk__cyclorama--dark" />
        <div className="dsk__rim-halo" />
        <div className="dsk__horizon" />
        <div className="dsk__portrait-wrap">
          <Image src="/hero/studio-dark.webp" alt="Nguyen Van Duc — Studio rim-light portrait" width={1260} height={1750} priority unoptimized draggable={false} className="dsk__portrait" />
        </div>
      </div>

      {/* ===== TOP LAYER: LIGHT STUDIO BACKLIGHT SCENE (RADIAL IRIS REVEAL) ===== */}
      <div className="dsk__scene dsk__scene--light" aria-hidden={mounted ? isDark : undefined}>
        <div className="dsk__cyclorama dsk__cyclorama--light" />
        <div className="dsk__softbox-glow" />
        <div className="dsk__horizon" />
        <div className="dsk__portrait-wrap">
          <Image src="/hero/studio-light.webp" alt="Nguyen Van Duc — Studio backlight portrait" width={1260} height={1750} priority unoptimized draggable={false} className="dsk__portrait" />
        </div>
      </div>

      {/* ===== STUDIO STROBE BLOOM ON SWITCH ===== */}
      <div className="dsk__flash" aria-hidden="true" />

      {/* ===== OVERHEAD LINEAR STUDIO FIXTURE ===== */}
      <div className="dsk__ceiling-bar" aria-hidden="true">
        <span className="dsk__ceiling-tube" />
      </div>

      {/* ===== HANGING STUDIO PULL-CORD SWITCH ===== */}
      <div
        className={`dsk__cord${dragging ? ' is-dragging' : ''}`}
        role="button"
        tabIndex={0}
        aria-label="Pull studio cord to toggle light or dark theme"
        aria-pressed={isDark}
        onPointerDown={onCordPointerDown}
        onPointerMove={onCordPointerMove}
        onPointerUp={onCordPointerUp}
        onPointerCancel={onCordPointerUp}
        onKeyDown={onCordKeyDown}
        suppressHydrationWarning
      >
        <span className="dsk__cord-mount" aria-hidden="true" />
        <span className="dsk__cord-wire" aria-hidden="true" />
        <span className="dsk__cord-handle" aria-hidden="true">
          <span className="dsk__cord-grip" />
          <span className="dsk__cord-led" />
        </span>
        <span className="dsk__cord-label" aria-hidden="true" suppressHydrationWarning>
          <span>{isDark ? 'PULL · LIGHT ON' : 'PULL · RIM DARK'}</span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M5 1.5V8.5M5 8.5L2.2 5.7M5 8.5L7.8 5.7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      {/* ===== SWISS VIEWFINDER FRAME & EDITORIAL STUDIO HUD ===== */}
      <div className="dsk__hud" aria-hidden="true">
        <span className="dsk__corner dsk__corner--tl" />
        <span className="dsk__corner dsk__corner--tr" />
        <span className="dsk__corner dsk__corner--bl" />
        <span className="dsk__corner dsk__corner--br" />

        <span className="dsk__reticle dsk__reticle--left" />
        <span className="dsk__reticle dsk__reticle--right" />

        <div className="dsk__meta dsk__meta--tl" suppressHydrationWarning>
          <div className="dsk__meta-row">
            <span className="dsk__status-dot" />
            <span className="dsk__meta-primary">STUDIO 01 // PORTRAIT</span>
          </div>
          <span className="dsk__meta-secondary">{isDark ? 'KEY: RIM SILHOUETTE · LOW-KEY' : 'KEY: 5600K BACKLIGHT · HIGH-KEY'}</span>
        </div>

        <div className="dsk__meta dsk__meta--bl">
          <span className="dsk__meta-primary">NGUYEN VAN DUC</span>
          <span className="dsk__meta-secondary">16.0544° N, 108.2022° E — DA NANG</span>
        </div>
      </div>

      {/* ===== ACCESSIBLE QUICK STUDIO LIGHTING BUTTON ===== */}
      <button
        type="button"
        className="dsk__mode-pill"
        onClick={() => toggle(true)}
        aria-label={isDark ? 'Turn on studio backlight (Light mode)' : 'Switch to studio rim light (Dark mode)'}
        aria-pressed={isDark}
        suppressHydrationWarning
      >
        <svg className="dsk__mode-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          {isDark ? (
            <>
              <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8 2.8A5.2 5.2 0 0 1 8 13.2" stroke="#ff6a3d" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="8" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </>
          )}
        </svg>
        <span className="dsk__mode-text" suppressHydrationWarning>
          {isDark ? 'RIM LIGHT' : 'BACKLIGHT'}
        </span>
      </button>
    </div>
  );
}
