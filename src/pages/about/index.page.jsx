/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable react/no-array-index-key */
/* eslint-disable no-return-assign */
import { useCallback, useRef, useState } from 'react';
import AboutBento from '@src/pages/about/components/bento/AboutBento';
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import CustomHead from '@src/components/dom/CustomHead';
import InfiniteText from '@src/components/animationComponents/infiniteText/Index';
import RotatingStamp from '@src/components/dom/RotatingStamp';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { TechIcon } from '@src/components/dom/TechIcons';
import TechLogoShowcase from '@src/pages/about/components/techLogoShowcase/TechLogoShowcase';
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
    showcaseLabel: 'FRONTEND & 3D ECOSYSTEM',
    color: '#0EA5E9',
    glow: 'rgba(14, 165, 233, 0.22)',
    title: 'Frontend & 3D Web',
    lead: 'Reactive interfaces and smooth 60 FPS WebGL experiences.',
    items: [
      {
        name: 'Next.js 14 & React 18',
        icons: ['nextjs', 'react', 'tailwind'],
        proof: 'App & Pages Router, SSR/SSG, Zustand state & modular UI.',
      },
      {
        name: 'Three.js & WebGL Shaders',
        icons: ['threejs', 'glsl'],
        proof: '360° 3D bag customizer & snap-to-mesh studio at Nét Studio.',
      },
      {
        name: 'Vue.js 3 & TypeScript',
        icons: ['vue', 'typescript', 'javascript'],
        proof: 'Typed interfaces & reactive Composition API SPAs.',
      },
      {
        name: 'GSAP & Lenis Motion',
        icons: ['gsap', 'html5', 'css3'],
        proof: 'Scroll-scrubbed timelines, SplitType & fluid transitions.',
      },
    ],
    logos: [
      { id: 'nextjs', name: 'Next.js 14', category: 'Framework', skillIdx: 0, brandColor: '#38BDF8' },
      { id: 'react', name: 'React 18', category: 'UI Library', skillIdx: 0, brandColor: '#38BDF8' },
      { id: 'tailwind', name: 'Tailwind', category: 'Styling', skillIdx: 0, brandColor: '#06B6D4' },
      { id: 'threejs', name: 'Three.js', category: '3D Engine', skillIdx: 1, brandColor: '#0EA5E9' },
      { id: 'glsl', name: 'GLSL', category: 'Shaders', skillIdx: 1, brandColor: '#818CF8' },
      { id: 'framer', name: 'Framer', category: 'Motion UI', skillIdx: 1, brandColor: '#0055FF' },
      { id: 'vue', name: 'Vue.js 3', category: 'SPA UI', skillIdx: 2, brandColor: '#42B883' },
      { id: 'typescript', name: 'TypeScript', category: 'Language', skillIdx: 2, brandColor: '#3178C6' },
      { id: 'javascript', name: 'JavaScript', category: 'Language', skillIdx: 2, brandColor: '#EAB308' },
      { id: 'gsap', name: 'GSAP', category: 'Scroll FX', skillIdx: 3, brandColor: '#88CE02' },
      { id: 'html5', name: 'HTML5', category: 'Markup', skillIdx: 3, brandColor: '#E34F26' },
      { id: 'css3', name: 'CSS / SCSS', category: 'Design', skillIdx: 3, brandColor: '#1572B6' },
    ],
  },
  {
    ballText: 'Backend',
    showcaseLabel: 'BACKEND & DATA STACK',
    color: '#6366F1',
    glow: 'rgba(99, 102, 241, 0.24)',
    title: 'Backend & Polyglot DB',
    lead: 'Normalized 3NF relational schemas, NoSQL documents & Redis cache.',
    items: [
      {
        name: 'Node.js & Express API',
        icons: ['nodejs', 'express', 'jwt'],
        proof: 'Modular REST gateways, JWT refresh rotation & RBAC.',
      },
      {
        name: 'PostgreSQL 16 (3NF)',
        icons: ['postgresql', 'sql', 'knex'],
        proof: '28 normalized ACID tables & Knex migrations in Nomadix.',
      },
      {
        name: 'MongoDB & Mongoose 7',
        icons: ['mongodb', 'json'],
        proof: 'GeoJSON 2dsphere spatial queries & indexed SOP schemas.',
      },
      {
        name: 'Redis 7 & Docker Compose',
        icons: ['redis', 'docker', 'python'],
        proof: 'Cache-aside cutting latency by 45% in containerized stacks.',
      },
    ],
    logos: [
      { id: 'nodejs', name: 'Node.js', category: 'Runtime', skillIdx: 0, brandColor: '#5FA04E' },
      { id: 'express', name: 'Express.js', category: 'REST API', skillIdx: 0, brandColor: '#818CF8' },
      { id: 'jwt', name: 'JWT / RBAC', category: 'Security', skillIdx: 0, brandColor: '#D63AFF' },
      { id: 'postgresql', name: 'PostgreSQL', category: '3NF SQL', skillIdx: 1, brandColor: '#4169E1' },
      { id: 'sql', name: 'SQL DDL', category: 'Queries', skillIdx: 1, brandColor: '#38BDF8' },
      { id: 'knex', name: 'Knex.js', category: 'Migrations', skillIdx: 1, brandColor: '#E16426' },
      { id: 'mongodb', name: 'MongoDB', category: 'NoSQL DB', skillIdx: 2, brandColor: '#47A248' },
      { id: 'json', name: 'JSON Schema', category: 'Documents', skillIdx: 2, brandColor: '#F59E0B' },
      { id: 'axios', name: 'REST / HTTP', category: 'Integrations', skillIdx: 2, brandColor: '#5A29E4' },
      { id: 'redis', name: 'Redis 7', category: 'In-Memory', skillIdx: 3, brandColor: '#FF4438' },
      { id: 'docker', name: 'Docker', category: 'Containers', skillIdx: 3, brandColor: '#2496ED' },
      { id: 'python', name: 'Python', category: 'Pipelines', skillIdx: 3, brandColor: '#3776AB' },
    ],
  },
  {
    ballText: 'Mobile',
    showcaseLabel: 'MOBILE, CLOUD & OPS',
    color: '#10B981',
    glow: 'rgba(16, 185, 129, 0.22)',
    title: 'Mobile, Cloud & Leadership',
    lead: 'Offline-first field apps, enterprise automation & team execution.',
    items: [
      {
        name: 'Android Java & React Native',
        icons: ['java', 'android', 'reactnative'],
        proof: 'Sub-5m GPS trail tracking & Mapbox geocoding in M-Hike.',
      },
      {
        name: 'Firebase & Cloud Firestore',
        icons: ['firebase', 'mapbox', 'googlemaps'],
        proof: 'Real-time snapshot streams & offline mobile persistence.',
      },
      {
        name: 'SharePoint & Power Automate',
        icons: ['sharepoint', 'powerautomate', 'powerfx'],
        proof: '#1 Cohort Award automating Vava Da Nang workflows (-40% time).',
      },
      {
        name: 'Club President & 1-on-1 Mentor',
        icons: ['git', 'github', 'leadership'],
        proof: 'GNews President, Hospital 199 sole dev & GPM IT Peer Mentor.',
      },
    ],
    logos: [
      { id: 'java', name: 'Java', category: 'Android', skillIdx: 0, brandColor: '#F89820' },
      { id: 'android', name: 'Android SDK', category: 'Native App', skillIdx: 0, brandColor: '#3DDC84' },
      { id: 'reactnative', name: 'React Native', category: 'Cross-App', skillIdx: 0, brandColor: '#38BDF8' },
      { id: 'firebase', name: 'Firebase', category: 'Cloud DB', skillIdx: 1, brandColor: '#F59E0B' },
      { id: 'mapbox', name: 'Mapbox', category: 'Geocoding', skillIdx: 1, brandColor: '#4264FB' },
      { id: 'googlemaps', name: 'GPS / Maps', category: 'Location', skillIdx: 1, brandColor: '#34A853' },
      { id: 'sharepoint', name: 'SharePoint', category: 'CMS Portal', skillIdx: 2, brandColor: '#038387' },
      { id: 'powerautomate', name: 'Automate', category: 'Workflows', skillIdx: 2, brandColor: '#0066FF' },
      { id: 'powerfx', name: 'Power Fx', category: 'Logic', skillIdx: 2, brandColor: '#A855F7' },
      { id: 'git', name: 'Git', category: 'VCS', skillIdx: 3, brandColor: '#F05032' },
      { id: 'github', name: 'GitHub', category: 'Team Ops', skillIdx: 3, brandColor: '#94A3B8' },
      { id: 'leadership', name: 'Leadership', category: 'Mentoring', skillIdx: 3, brandColor: '#F59E0B' },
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
  const [isLoading, lenis] = useStore(useShallow((state) => [state.isLoading, state.lenis]));
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeSkillByPillar, setActiveSkillByPillar] = useState({ 0: 0, 1: 0, 2: 0 });

  const heroRef = useRef(null);
  const manifestoRef = useRef(null);

  const capLeftRef = useRef(null);
  const capRightRef = useRef(null);
  const pillarRefs = useRef([]);

  const horizSectionRef = useRef(null);
  const horizTrackRef = useRef(null);

  const selectSkill = useCallback((pIdx, sIdx) => {
    setActivePillarIdx(pIdx);
    setActiveSkillByPillar((prev) => ({ ...prev, [pIdx]: sIdx }));
  }, []);

  const jumpToPillar = useCallback(
    (idx) => {
      setActivePillarIdx(idx);
      const target = pillarRefs.current[idx];
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: -90, duration: 0.9 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    [lenis],
  );

  // 1. Sticky Tech Logo Showcase Scroll Sync (Frontend -> Backend -> Mobile)
  useIsomorphicLayoutEffect(() => {
    if (isLoading || isMobile || !capRightRef.current || !windowSize.width) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      pillarRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          id: `about-pillar-${idx}`,
          trigger: el,
          start: 'top 52%',
          end: 'bottom 48%',
          scroller: document?.querySelector('main'),
          invalidateOnRefresh: true,
          onEnter: () => setActivePillarIdx(idx),
          onEnterBack: () => setActivePillarIdx(idx),
        });
      });
    });

    return () => {
      ctx.kill();
    };
  }, [isLoading, isMobile, windowSize.width]);

  // 2. GSAP Horizontal Scroll Approach Track (CSS sticky — zero DOM reparenting)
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

  const activePillar = PILLARS[activePillarIdx] || PILLARS[0];

  return (
    <>
      <CustomHead {...seo} />

      {/* === BEAT 1: PARALLAX CURTAIN HERO === */}
      <section ref={heroRef} className={clsx(styles.heroRoot, 'layout-block-inner')}>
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

        <AboutBento />

        <div className={styles.marqueeWrap}>
          <InfiniteText text="3D Web · Polyglot DB · Mobile" length={4} />
        </div>
      </section>

      {/* === BEAT 2: 3D WORD MANIFESTO & GIANT METRICS === */}
      <section ref={manifestoRef} className={clsx(styles.manifestoSection, 'layout-block-inner')}>
        <div className={styles.manifestoSticky}>
          <span className={styles.manifestoQuoteGlyph} aria-hidden="true">
            “
          </span>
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

      {/* === BEAT 3: INTERACTIVE TECH LOGO CAPABILITIES (FE · BE · MOBILE) === */}
      <section className={clsx(styles.capSection, 'layout-block-inner')}>
        <div className={styles.capHeading}>
          <h2 className="h1">
            <AppearByWords>Capabilities</AppearByWords>
          </h2>
        </div>

        <div className={styles.capSplit}>
          <div ref={capLeftRef} className={styles.capLeft}>
            {!isMobile && (
              <div className={styles.showcaseStickyWindow}>
                <TechLogoShowcase
                  key={activePillar.ballText}
                  pillar={activePillar}
                  pillarIndex={activePillarIdx}
                  activeSkillIdx={activeSkillByPillar[activePillarIdx] ?? 0}
                  onSelectSkill={(sIdx) => selectSkill(activePillarIdx, sIdx)}
                  totalPillars={PILLARS.length}
                  onJumpPillar={jumpToPillar}
                />
              </div>
            )}
          </div>

          <div ref={capRightRef} className={styles.capRight}>
            {PILLARS.map((pillar, pIdx) => (
              <div key={pillar.title} ref={(el) => (pillarRefs.current[pIdx] = el)} className={styles.pillarBlock}>
                {isMobile && (
                  <div className={styles.mobileShowcaseWindow}>
                    <TechLogoShowcase
                      pillar={pillar}
                      pillarIndex={pIdx}
                      activeSkillIdx={activeSkillByPillar[pIdx] ?? 0}
                      onSelectSkill={(sIdx) => selectSkill(pIdx, sIdx)}
                      totalPillars={PILLARS.length}
                    />
                  </div>
                )}

                <span className={styles.pillarNum} style={{ color: pillar.color }}>
                  0{pIdx + 1} · {pillar.ballText.toUpperCase()}
                </span>
                <h3 className="h3">{pillar.title}</h3>
                <p className={clsx('p-l', styles.pillarLead)}>{pillar.lead}</p>

                <div className={styles.skillList}>
                  {pillar.items.map((item, sIdx) => {
                    const isOpen = (activeSkillByPillar[pIdx] ?? 0) === sIdx;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => selectSkill(pIdx, sIdx)}
                        onMouseEnter={() => {
                          if (!isMobile) selectSkill(pIdx, sIdx);
                        }}
                        className={clsx(styles.skillRow, isOpen && styles.skillRowOpen)}
                        style={{ '--skill-accent': pillar.color }}
                      >
                        <div className={styles.skillHead}>
                          <div className={styles.skillTitleCluster}>
                            <span className={styles.skillMiniIcons} aria-hidden="true">
                              {item.icons.map((iconId) => (
                                <TechIcon key={iconId} id={iconId} size={18} />
                              ))}
                            </span>
                            <span className="h6">{item.name}</span>
                          </div>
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
