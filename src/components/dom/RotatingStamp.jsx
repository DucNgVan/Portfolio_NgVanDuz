import { useId } from 'react';
import clsx from 'clsx';
import styles from './rotatingStamp.module.scss';

function RotatingStamp({ text = 'CREATIVE ENGINEER · 3D WEB · FULL-STACK · ', className = '', size = 'md' }) {
  const pathId = useId();
  return (
    <div className={clsx(styles.stamp, styles[size], className)} aria-hidden="true">
      <svg viewBox="0 0 140 140" className={styles.ring}>
        <defs>
          <path id={pathId} d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0" />
        </defs>
        <text className={styles.ringText}>
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className={styles.core}>
        <svg viewBox="0 0 24 24" className={styles.spark}>
          <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

export default RotatingStamp;
