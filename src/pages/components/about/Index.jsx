import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import RotatingStamp from '@src/components/dom/RotatingStamp';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/about/styles/about.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';

function About() {
  const isMobile = useIsMobile();
  const rootRef = useRef();
  const animatedImageRef = useRef();

  const setupScrollAnimation = () => {
    const ctx = gsap.context(() => {
      if (!animatedImageRef.current) return;
      gsap.set(animatedImageRef.current, { top: !isMobile ? '-20vw' : '0' });
      if (!isMobile && rootRef.current) {
        gsap.to(animatedImageRef.current, {
          top: '20vw',
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            scroller: document?.querySelector('main'),
            invalidateOnRefresh: true,
          },
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupScrollAnimation();
    return () => ctx.kill();
  }, [isMobile]);

  const renderImageContainer = () => (
    <div className={styles.imageContainer}>
      <Image
        src="/giats/front.webp"
        sizes="(max-width: 768px) 80vw, 35vw"
        fill
        style={{ objectFit: 'cover' }}
        alt="Nguyen Van Duc"
      />
      <RotatingStamp size="sm" className={styles.portraitStamp} />
    </div>
  );

  return (
    <section ref={rootRef} className={styles.root}>
      <div className={clsx(styles.nameContainer, 'layout-block-inner')}>
        <AppearTitle>
          <h1 className={clsx('h1', 'medium')}>Hey, My name&apos;s</h1>
          <h1 className={clsx('h1', 'medium')}>Nguyen Van Duc!</h1>
        </AppearTitle>
      </div>

      <div className={clsx(styles.container, 'layout-grid-inner')}>
        {isMobile ? renderImageContainer() : null}
        <div className={clsx(styles.descWrapper)} ref={animatedImageRef}>
          <AppearTitle>
            <div className="p-l">“As a software engineering student preparing</div>
            <div className="p-l">
              for my first professional internship, I focus on turning
            </div>
            <div className="p-l">
              classroom theory into practical applications — from interactive
            </div>
            <div className="p-l">3D web interfaces to robust relational backends”</div>
          </AppearTitle>
        </div>
        {!isMobile ? renderImageContainer() : null}
        <div className={clsx(styles.descWrapperBottom)}>
          {!isMobile ? (
            <AppearTitle key="desktop-descWrapperBottom">
              <h6 className="h6">
                Software Engineering undergraduate at University of Greenwich (Da Nang).
              </h6>
              <h6 className="h6">
                Actively seeking an Internship in Frontend, Backend, or Fullstack development.
              </h6>
              <h6 className="h6">
                Hands-on project experience with Next.js, Three.js, Node.js, PostgreSQL (3NF),
              </h6>
              <h6 className="h6">
                and Docker. Top 3 GPA student eager to learn and contribute to production products.
              </h6>
            </AppearTitle>
          ) : (
            <AppearTitle key="mobile-descWrapperBottom">
              <h6 className="h6">
                Software Engineering undergraduate at Greenwich Vietnam (Da Nang),
              </h6>
              <h6 className="h6">
                actively seeking an Internship in Frontend or Fullstack development.
              </h6>
              <h6 className="h6">
                Hands-on project experience with Next.js, Three.js, Node.js, and PostgreSQL.
              </h6>
              <h6 className="h6">
                Top 3 GPA student eager to learn from experienced mentors.
              </h6>
            </AppearTitle>
          )}
          <div className={clsx(styles.buttonContainer)}>
            <ButtonLink href="/about" label="ABOUT ME" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
