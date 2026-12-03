/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable react/no-array-index-key */
/* eslint-disable no-return-assign */
import { useRef, useState } from 'react';
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import CustomHead from '@src/components/dom/CustomHead';
import Image from 'next/image';
import InfiniteText from '@src/components/animationComponents/infiniteText/Index';
import MagicBall from '@src/pages/about/components/magicball/MagicBall';
import RotatingStamp from '@src/components/dom/RotatingStamp';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import TextOpacity from '@src/components/animationComponents/textOpacity/Index';
import clsx from 'clsx';
import { gsap } from 'gsap';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';
import styles from './about.module.scss';

const seo = {
  title: 'Nguyen Van Duc — About & Capabilities',
  description: 'Software Engineering undergraduate at University of Greenwich Vietnam (Da Nang). Full-stack, 3D WebGL, polyglot backend, and mobile development.',
  keywords: ['Nguyen Van Duc', 'Software Engineering Intern', 'University of Greenwich Vietnam', 'DUCNGVAN'],
};

const STATS = [
  { num: 'Top 3', label: 'Highest Cohort GPA · Greenwich' },
  { num: '#1', label: 'Best Student Score · COMP1643' },
  { num: '2nd', label: 'Prize · Healthcare Tech Sprint' },
  { num: '05', label: 'End-to-End Software Systems' },
];

const PILLARS = [
  {
    ballText: 'Frontend',
    color: '#0EA5E9',
    title: 'Frontend & 3D Web',
    lead: 'Reactive interfaces and smooth 60 FPS WebGL experiences.',
    items: [
      {
        name: 'Next.js 14 & React 18',
        proof: 'App & Pages Router, SSR/SSG, Zustand state & modular UI.',
      },
      {
        name: 'Three.js & WebGL Shaders',
        proof: '360° 3D bag customizer & snap-to-mesh studio at Nét Studio.',
      },
      {
        name: 'Vue.js 3 & TypeScript',
        proof: 'Typed interfaces & reactive Composition API SPAs.',
      },
      {
        name: 'GSAP & Lenis Motion',
        proof: 'Scroll-scrubbed timelines, SplitType & fluid transitions.',
      },
    ],
  },
  {
    ballText: 'Backend',
    color: '#6366F1',
    title: 'Backend & Polyglot DB',
    lead: 'Normalized 3NF relational schemas, NoSQL documents & Redis cache.',
    items: [
      {
        name: 'Node.js & Express API',
        proof: 'Modular REST gateways, JWT refresh rotation & RBAC.',
      },
      {
        name: 'PostgreSQL 16 (3NF)',
        proof: '28 normalized ACID tables & Knex migrations in Nomadix.',
      },
      {
        name: 'MongoDB & Mongoose 7',
        proof: 'GeoJSON 2dsphere spatial queries & indexed SOP schemas.',
      },
      {
        name: 'Redis 7 & Docker Compose',
        proof: 'Cache-aside cutting latency by 45% in containerized stacks.',
      },
    ],
  },
  {
    ballText: 'Mobile',
    color: '#10B981',
    title: 'Mobile, Cloud & Leadership',
    lead: 'Offline-first field apps, enterprise automation & team execution.',
    items: [
      {
        name: 'Android Java & React Native',
        proof: 'Sub-5m GPS trail tracking & Mapbox geocoding in M-Hike.',
      },
      {
        name: 'Firebase & Cloud Firestore',
        proof: 'Real-time snapshot streams & offline mobile persistence.',
      },
      {
        name: 'SharePoint & Power Automate',
        proof: '#1 Cohort Award automating Vava Da Nang workflows (-40% time).',
      },
      {
        name: 'Club President & 1-on-1 Mentor',
        proof: 'GNews President, Hospital 199 sole dev & GPM IT Peer Mentor.',
      },
    ],
  },
];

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

function Page() {
  const isMobile = useIsMobile();
  const windowSize = useWindowSize();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));
  const [activeSkill, setActiveSkill] = useState('0-0');

  const heroRef = useRef(null);
  const bgImgRef = useRef(null);
  const floatPortraitRef = useRef(null);
  const manifestoRef = useRef(null);

  const capLeftRef = useRef(null);
  const capRightRef = useRef(null);
  const pillarRefs = useRef([]);
  const shapeRefs = useRef([]);

  const horizSectionRef = useRef(null);
  const horizTrackRef = useRef(null);

  // 1. Hero Dual-Layer Parallax
  useIsomorphicLayoutEffect(() => {
    if (isLoading || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { yPercent: -8, scale: 1.1 },
          {
            yPercent: 12,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              scroller: document?.querySelector('main'),
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (floatPortraitRef.current && !isMobile) {
        gsap.fromTo(
          floatPortraitRef.current,
          { yPercent: 14 },
          {
            yPercent: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              scroller: document?.querySelector('main'),
              invalidateOnRefresh: true,
            },
          },
        );
      }
    }, heroRef);

    return () => ctx.kill();
  }, [isLoading, isMobile]);

  // 2. Sticky 3D MagicBall Capabilities (CSS sticky — zero DOM reparenting)
  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile || !capRightRef.current || !windowSize.width) {
      return undefined;
    }

    const validShapes = shapeRefs.current.filter(Boolean);
    if (validShapes.length === 0) return undefined;

    const ctx = gsap.context(() => {
      shapeRefs.current.forEach((shape, idx) => {
        if (!shape || !pillarRefs.current[idx]) return;
        gsap.set(shape, { yPercent: idx === 0 ? 0 : -110 });

        ScrollTrigger.create({
          id: `about-ball-${idx}`,
          trigger: pillarRefs.current[idx],
          start: idx === 0 ? 'top-=300%' : 'top center',
          end: 'bottom center',
          scroller: document?.querySelector('main'),
          invalidateOnRefresh: true,
          onEnter: () => {
            if (idx > 0) {
              gsap.fromTo(shape, { yPercent: -110 }, { yPercent: 0, duration: 0.9, ease: 'bounce.out', overwrite: true });
            }
          },
          onLeave: () => {
            if (idx < PILLARS.length - 1) {
              gsap.to(shape, {
                yPercent: 110,
                duration: 0.65,
                ease: 'power2.in',
                overwrite: true,
              });
            }
          },
          onEnterBack: () => {
            if (idx < PILLARS.length - 1) {
              gsap.fromTo(shape, { yPercent: -110 }, { yPercent: 0, duration: 0.85, ease: 'bounce.out', overwrite: true });
            }
          },
          onLeaveBack: () => {
            if (idx > 0) {
              gsap.to(shape, {
                yPercent: 110,
                duration: 0.65,
                ease: 'power2.in',
                overwrite: true,
              });
            }
          },
        });
      });
    });

    return () => {
      ctx.kill();
    };
  }, [isLoading, isMobile, windowSize.width]);

  // 3. GSAP Horizontal Scroll Approach Track (CSS sticky — zero DOM reparenting)
  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile || !horizSectionRef.current || !horizTrackRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        const trackWidth = horizTrackRef.current.scrollWidth;
        return -(trackWidth - window.innerWidth + 120);
      };

      gsap.to(horizTrackRef.current, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          id: 'about-horiz-scroll',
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
      ScrollTrigger.getById('about-horiz-scroll')?.kill();
    };
  }, [isLoading, isMobile, windowSize.width]);

  return (
    <>
      <CustomHead {...seo} />

      {/* === BEAT 1: PARALLAX CURTAIN HERO === */}
      <section ref={heroRef} className={clsx(styles.heroRoot, 'layout-block-inner')}>
        <div className={styles.heroAura} aria-hidden="true" />
        <div className={styles.heroTop}>
          <div>
            <div className={styles.eyebrowRow}>
              <span className={clsx('p-x', styles.eyebrow)}>UNIVERSITY OF GREENWICH · DA NANG, VN</span>
              <span className={styles.coordTag}>16°02&apos;N · 108°12&apos;E</span>
            </div>
            <h1 className={clsx('h1', styles.heroTitle)}>
              <AppearByWords>Nguyen Van Duc</AppearByWords>
            </h1>
            <div className={styles.heroAccentRule} aria-hidden="true" />
          </div>

          <div className={styles.heroTopRight}>
            <div className={styles.heroRightCluster}>
              <RotatingStamp className={styles.heroStamp} />
              <div className={styles.heroRightText}>
                <p className="p-l">Final-year Software Engineering student seeking a Frontend, Backend, or Full-Stack Internship.</p>
                <ButtonLink href="/NguyenVanDuc_CV.pdf" download="NguyenVanDuc_CV.pdf" target label="DOWNLOAD CV" />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.heroStage}>
          <div ref={bgImgRef} className={styles.heroBgImg}>
            <Image quality={95} src="/giats/back.webp" alt="Nguyen Van Duc" fill sizes="100vw" />
          </div>

          <div className={styles.heroStageVignette} aria-hidden="true" />

          <div className={styles.stageHudTop} aria-hidden="true">
            <span className={styles.hudPill}>
              <i className={styles.liveDot} /> OPEN FOR INTERNSHIP · 2026
            </span>
            <span className={styles.hudCode}>[ ATELIER // 00 ]</span>
          </div>

          <div className={styles.stageHudBottom} aria-hidden="true">
            <span className={styles.hudCaption}>PORTRAIT DIPTYCH · SOFTWARE &amp; 3D WEB CRAFT</span>
          </div>

          <div ref={floatPortraitRef} className={styles.floatingPortrait}>
            <Image src="/giats/front.webp" alt="Nguyen Van Duc Portrait" fill sizes="(max-width: 812px) 45vw, 22vw" />
            <div className={styles.portraitTag} aria-hidden="true">
              <span>FIG. 01</span>
              <span>DEV STUDIO</span>
            </div>
          </div>
        </div>

        <div className={styles.marqueeWrap}>
          <InfiniteText text="3D Web · Polyglot DB · Mobile" length={4} />
        </div>
      </section>

      {/* === BEAT 2: 3D WORD MANIFESTO & GIANT METRICS === */}
      <section ref={manifestoRef} className={clsx(styles.manifestoSection, 'layout-block-inner')}>
        <div className={styles.manifestoSticky}>
          <div className={styles.manifestoGlow} aria-hidden="true" />
          <span className={styles.manifestoQuoteGlyph} aria-hidden="true">“</span>
          <span className={styles.manifestoEyebrow}>01 // ENGINEERING PHILOSOPHY</span>
          <h2 className={clsx('h3', styles.manifestoText)}>
            {!isLoading && (
              <TextOpacity trigger={manifestoRef.current}>
                Turning computer science fundamentals into interactive 3D web experiences, normalized 3NF relational backends, and resilient mobile apps — ready to learn from senior mentors and ship
                in production.
              </TextOpacity>
            )}
          </h2>
        </div>
      </section>

      <section className={clsx(styles.statsStrip, 'layout-block-inner')}>
        <div className={styles.statsGrid}>
          {STATS.map((s, idx) => (
            <div key={s.num} className={styles.statCell}>
              <span className={styles.statIdx}>0{idx + 1}</span>
              <AppearTitle>
                <div className="h2">{s.num}</div>
                <p className="p-l">{s.label}</p>
              </AppearTitle>
            </div>
          ))}
        </div>
      </section>

      {/* === BEAT 3: 3D WEBGL MAGICBALL CAPABILITIES === */}
      <section className={clsx(styles.capSection, 'layout-block-inner')}>
        <div className={styles.capHeading}>
          <h2 className="h1">
            <AppearByWords>Capabilities</AppearByWords>
          </h2>
        </div>

        <div className={styles.capSplit}>
          <div ref={capLeftRef} className={styles.capLeft}>
            {!isMobile &&
              PILLARS.map((pillar, idx) => (
                <div key={pillar.ballText} className={styles.ballWindow}>
                  <div ref={(el) => (shapeRefs.current[idx] = el)} className={styles.ballInner}>
                    <MagicBall isSphere color={pillar.color} text={pillar.ballText} roughness={0.38} />
                  </div>
                </div>
              ))}
            <div className={styles.capMask} />
          </div>

          <div ref={capRightRef} className={styles.capRight}>
            {PILLARS.map((pillar, pIdx) => (
              <div key={pillar.title} ref={(el) => (pillarRefs.current[pIdx] = el)} className={styles.pillarBlock}>
                {isMobile && (
                  <div className={styles.mobileBallWindow}>
                    <MagicBall isSphere color={pillar.color} text={pillar.ballText} roughness={0.45} />
                  </div>
                )}

                <span className={styles.pillarNum}>0{pIdx + 1}</span>
                <h3 className="h3">{pillar.title}</h3>
                <p className={clsx('p-l', styles.pillarLead)}>{pillar.lead}</p>

                <div className={styles.skillList}>
                  {pillar.items.map((item, sIdx) => {
                    const key = `${pIdx}-${sIdx}`;
                    const isOpen = activeSkill === key;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setActiveSkill(isOpen ? null : key)}
                        onMouseEnter={() => {
                          if (!isMobile) setActiveSkill(key);
                        }}
                        className={clsx(styles.skillRow, isOpen && styles.skillRowOpen)}
                      >
                        <div className={styles.skillHead}>
                          <span className="h6">{item.name}</span>
                          <span className={styles.skillDot} />
                        </div>
                        <div className={styles.skillProofWrap}>
                          <p className={styles.skillProof}>{item.proof}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === BEAT 4: HORIZONTAL SCROLL PIPELINE === */}
      <section ref={horizSectionRef} className={styles.horizSection}>
        <div className={styles.horizSticky}>
          <div className={clsx(styles.horizTop, 'layout-block-inner')}>
            <span className="p-x">HOW I WORK & COLLABORATE</span>
            <h2 className="h2">Engineering Rhythm</h2>
          </div>

          <div ref={horizTrackRef} className={styles.horizTrack}>
            {HORIZONTAL_STEPS.map((step) => (
              <div key={step.num} className={styles.horizCard} style={{ '--step-accent': step.accent }}>
                <div className={styles.horizCardTop}>
                  <span className={styles.bigStroke}>{step.num}</span>
                  <span className={styles.stepDot} />
                </div>
                <h3 className="h3">{step.title}</h3>
                <p className="p-l">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Page;
