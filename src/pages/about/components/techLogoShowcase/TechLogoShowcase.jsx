import clsx from 'clsx';
import { TechIcon } from '@src/components/dom/TechIcons';
import styles from './techLogoShowcase.module.scss';

export default function TechLogoShowcase({ pillar, pillarIndex, activeSkillIdx, onSelectSkill, totalPillars = 3, onJumpPillar }) {
  const safeSkillIdx = typeof activeSkillIdx === 'number' && activeSkillIdx >= 0 ? activeSkillIdx : 0;
  const activeItem = pillar.items[safeSkillIdx] || pillar.items[0];

  return (
    <div
      className={styles.board}
      style={{
        '--pillar-accent': pillar.color,
        '--pillar-glow': pillar.glow || 'rgba(14, 165, 233, 0.2)',
      }}
    >
      <div className={styles.boardGridBg} aria-hidden="true" />
      <div className={styles.boardAura} aria-hidden="true" />

      {/* Top Bar: Pillar Identity & Quick Step Dots */}
      <div className={styles.boardHeader}>
        <div className={styles.headerMeta}>
          <span className={styles.accentDot} aria-hidden="true" />
          <span className={styles.boardTag}>{`0${pillarIndex + 1} // ${pillar.showcaseLabel || pillar.ballText}`}</span>
        </div>

        <div className={styles.pillarIndicator} aria-label={`Section ${pillarIndex + 1} of ${totalPillars}`}>
          {Array.from({ length: totalPillars }).map((_, idx) => (
            <button
              // eslint-disable-next-line react/no-array-index-key
              key={idx}
              type="button"
              aria-label={`Jump to capability pillar 0${idx + 1}`}
              aria-current={idx === pillarIndex ? 'step' : undefined}
              onClick={() => onJumpPillar?.(idx)}
              className={clsx(styles.stepPill, idx === pillarIndex && styles.stepPillActive)}
            />
          ))}
        </div>
      </div>

      {/* Interactive Brand Logo Matrix */}
      <div className={styles.logoGrid} role="group" aria-label={`${pillar.title} languages and technologies`}>
        {pillar.logos.map((logo) => {
          const isHighlighted = logo.skillIdx === safeSkillIdx;
          return (
            <button
              key={`${pillar.ballText}-${logo.id}-${logo.name}`}
              type="button"
              onClick={() => onSelectSkill?.(logo.skillIdx)}
              onMouseEnter={() => onSelectSkill?.(logo.skillIdx)}
              aria-pressed={isHighlighted}
              className={clsx(styles.logoTile, isHighlighted && styles.logoTileActive)}
              style={{ '--tile-brand': logo.brandColor || pillar.color }}
            >
              <span className={styles.tileHighlightDot} aria-hidden="true" />
              <div className={styles.iconFrame}>
                <TechIcon id={logo.id} size={30} />
              </div>
              <span className={styles.tileName}>{logo.name}</span>
              <span className={styles.tileCat}>{logo.category}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Live Spotlight Proof */}
      <div className={styles.spotlightBar}>
        <div className={styles.spotlightTop}>
          <span className={styles.spotlightLabel}>FOCUSED CAPABILITY</span>
          <strong className={styles.spotlightTitle}>{activeItem?.name}</strong>
        </div>
        <p className={styles.spotlightProof}>{activeItem?.proof}</p>
      </div>
    </div>
  );
}
