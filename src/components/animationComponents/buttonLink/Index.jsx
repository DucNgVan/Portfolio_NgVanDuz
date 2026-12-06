import { useCallback, useRef } from 'react';

import Arrow from '@src/components/imageComponents/Arrow';
import Link from 'next/link';
import clsx from 'clsx';
import gsap from 'gsap';
import styles from '@src/components/animationComponents/buttonLink/buttonLink.module.scss';

function ButtonLink({ href = '#', label, target = false, download = undefined, onClick }) {
  const buttonRef = useRef(null);
  const spanRef = useRef(null);
  const relsRef = useRef({ relX: 50, relY: 50 });

  const handleMouseEnter = useCallback((e) => {
    const button = buttonRef.current;
    const span = spanRef.current;
    if (!button || !span) return;

    const { clientX, clientY } = e;
    const parentOffset = button.getBoundingClientRect();
    const isTop = clientY < parentOffset.top + parentOffset.height / 2;
    const relX = parentOffset.width ? ((clientX - parentOffset.left) / parentOffset.width) * 100 : 50;
    const relY = isTop ? 0 : 100;

    relsRef.current = { relX, relY };

    gsap.killTweensOf(span);
    gsap.set(span, { top: `${relY}%`, left: `${relX}%` });
  }, []);

  const handleMouseLeave = useCallback(() => {
    const span = spanRef.current;
    if (!span) return;

    const { relX, relY } = relsRef.current;
    gsap.to(span, {
      duration: 0.6,
      top: `${relY}%`,
      left: `${relX}%`,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, []);

  const isButtonAction = Boolean(onClick && (!href || href === '#' || href.startsWith('mailto:')));

  const innerContent = (
    <>
      <span className={clsx('p-x', styles.labelClassic)}>{label}</span>
      <Arrow className={styles.arrowClassic} />
      <span className={styles.ball} ref={spanRef} aria-hidden="true" />
    </>
  );

  if (isButtonAction) {
    return (
      <button type="button" aria-label={label} ref={buttonRef} className={clsx('p-xs', styles.btnPosnawr)} onClick={onClick} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        {innerContent}
      </button>
    );
  }

  return (
    <Link
      ref={buttonRef}
      target={target && !download ? '_blank' : undefined}
      rel={target && !download ? 'noopener noreferrer' : undefined}
      download={download}
      aria-label={label}
      scroll={false}
      href={href}
      onClick={onClick}
      className={clsx('p-xs', styles.btnPosnawr)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {innerContent}
    </Link>
  );
}

export default ButtonLink;
