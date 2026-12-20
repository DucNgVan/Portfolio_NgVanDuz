import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import styles from './swissSculpture.module.scss';

const SculptureCanvas = dynamic(() => import('./SculptureCanvas'), {
  ssr: false,
  loading: () => <div className={styles.canvasFallback} aria-hidden="true" />,
});

export default function SwissSculptureHero() {
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotX: 0.18,
    rotY: 0.45,
    velX: 0,
    velY: 0,
  });

  useEffect(() => {
    setMounted(true);

    const readTheme = () => {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'dark' || attr === 'light') return attr;
      try {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch (e) {
        // Ignore private browsing storage access error
      }
      return 'light';
    };

    setTheme(readTheme());

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onMqChange);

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
      observer.disconnect();
      mq.removeEventListener?.('change', onMqChange);
    };
  }, []);

  const handlePointerDown = (e) => {
    dragRef.current.dragging = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.velX = 0;
    dragRef.current.velY = 0;
    setDragging(true);
    setHasInteracted(true);
    if (e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (err) {
        // Ignore pointer capture errors
      }
    }
  };

  const handlePointerMove = (e) => {
    if (stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      if (rect.width && rect.height) {
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
    }

    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    const rotDeltaY = dx * 0.009;
    const rotDeltaX = dy * 0.007;
    dragRef.current.rotY += rotDeltaY;
    dragRef.current.rotX = Math.max(-1.25, Math.min(1.25, dragRef.current.rotX + rotDeltaX));
    dragRef.current.velX = rotDeltaY * 0.85;
    dragRef.current.velY = rotDeltaX * 0.85;
  };

  const handlePointerUp = () => {
    if (!dragRef.current.dragging) return;
    dragRef.current.dragging = false;
    setDragging(false);
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
    if (dragRef.current.dragging) {
      dragRef.current.dragging = false;
      setDragging(false);
    }
  };

  const isDark = mounted && theme === 'dark';

  return (
    <div
      ref={stageRef}
      className={`${styles.stage}${dragging ? ` ${styles.isDragging}` : ''}`}
      data-theme={mounted ? theme : 'server'}
      role="img"
      aria-label="Interactive 3D liquid crystal glass sculpture — drag to rotate 360 degrees"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      suppressHydrationWarning
    >
      {/* Pure Swiss Gallery Studio Cyclorama Backdrop */}
      <div className={styles.cyclorama} aria-hidden="true" />
      <div className={styles.softAura} aria-hidden="true" />
      <div className={styles.horizonLine} aria-hidden="true" />

      {/* Crisp Interactive 3D Refractive Glass Sculpture */}
      <div className={styles.canvasWrap}>
        <SculptureCanvas isDark={isDark} pointerRef={pointerRef} dragRef={dragRef} reducedMotion={reducedMotion} />
      </div>

      {/* Whisper-quiet Swiss editorial micro corner hairlines (zero text clutter) */}
      <div className={styles.frameHairlines} aria-hidden="true">
        <span className={`${styles.tick} ${styles.tickTl}`} />
        <span className={`${styles.tick} ${styles.tickTr}`} />
        <span className={`${styles.tick} ${styles.tickBl}`} />
        <span className={`${styles.tick} ${styles.tickBr}`} />
      </div>

      {/* Ultra-minimal whisper interaction cue that fades once dragged */}
      <span className={`${styles.dragCue}${hasInteracted ? ` ${styles.dragCueHidden}` : ''}`} aria-hidden="true">
        DRAG · 360°
      </span>
    </div>
  );
}
