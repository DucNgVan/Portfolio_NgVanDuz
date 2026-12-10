import { useRef } from 'react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/engineeringRhythm/styles/engineeringRhythm.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';

const HORIZONTAL_STEPS = [
  {
    num: '01',
    accent: '#0EA5E9',
    title: 'Understand',
    desc: 'Map real user workflows, edge cases, and domain constraints before touching code.',
  },
  {
    num: '02',
    accent: '#6366F1',
    title: 'Architect 3NF',
    desc: 'Model ER schemas, relational/NoSQL boundaries, and clean REST contracts.',
  },
  {
    num: '03',
    accent: '#10B981',
    title: 'Build Modular',
    desc: 'Craft decoupled backend services and responsive, accessible UI components.',
  },
  {
    num: '04',
    accent: '#F59E0B',
    title: 'Verify & Tune',
    desc: 'Test APIs, profile 60 FPS render loops, and audit mobile/desktop viewports.',
  },
  {
    num: '05',
    accent: '#FF6A3D',
    title: 'Learn & Grow',
    desc: 'Welcome every senior code review with humility, curiosity, and ownership.',
  },
];

function EngineeringRhythm() {
  const isMobile = useIsMobile();
  const windowSize = useWindowSize();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));

  const horizSectionRef = useRef(null);
  const horizTrackRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile || !horizSectionRef.current || !horizTrackRef.current) {
      return undefined;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        if (!horizTrackRef.current) return 0;
        const trackWidth = horizTrackRef.current.scrollWidth;
        return -Math.max(0, trackWidth - window.innerWidth + 120);
      };

      gsap.to(horizTrackRef.current, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          id: 'home-horiz-scroll',
          trigger: horizSectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          scroller: document?.querySelector('main'),
          invalidateOnRefresh: true,
        },
      });
    }, horizSectionRef);

    return () => {
      ctx.kill();
      ScrollTrigger.getById('home-horiz-scroll')?.kill();
    };
  }, [isLoading, isMobile, windowSize.width]);

  return (
    <section id="engineering-rhythm" data-section="engineering-rhythm" ref={horizSectionRef} className={styles.horizSection}>
      <div className={styles.horizSticky}>
        <div className={clsx(styles.horizTop, 'layout-block-inner')}>
          <span className="p-x">HOW I WORK &amp; COLLABORATE</span>
          <h2 className="h2">Engineering Rhythm</h2>
        </div>

        <div ref={horizTrackRef} className={styles.horizTrack}>
          {HORIZONTAL_STEPS.map((step) => (
            <div key={step.num} className={styles.horizCard} style={{ '--step-accent': step.accent }}>
              <div className={styles.horizCardTop}>
                <span className={styles.bigStroke}>{step.num}</span>
                <span className={styles.stepDot} aria-hidden="true" />
              </div>
              <h3 className="h3">{step.title}</h3>
              <p className="p-l">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EngineeringRhythm;
