import TextOpacity from '@src/components/animationComponents/textOpacity/Index';
import clsx from 'clsx';
import styles from '@src/pages/components/quote/styles/quote.module.scss';
import { useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Quote() {
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));

  const rootRef = useRef();
  const textRef = useRef();

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-block-inner')}>
      <div className={styles.stickyStage}>
        <div className={styles.ambientGlow} aria-hidden="true" />
        <span className={styles.quoteWatermark} aria-hidden="true">“</span>
        <span className={styles.eyebrow}>ENGINEERING MANIFESTO · CRAFT &amp; FUNDAMENTALS</span>
        <h3 ref={textRef} className={clsx(styles.text, 'h3')}>
          {!isLoading && (
            <TextOpacity textRef={textRef.current} trigger={rootRef.current}>
              Every meaningful engineering journey starts with strong fundamentals
              and a willingness to build hands-on. I focus on writing clean,
              maintainable code across web and backend systems — eager to learn
              from experienced mentors and grow through real-world challenges.
            </TextOpacity>
          )}
        </h3>
      </div>
    </section>
  );
}

export default Quote;
