import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import styles from '@src/pages/projects/components/nextProject/styles/nextProject.module.scss';

function NextProject({ nextProject }) {
  return (
    <section className={clsx(styles.nextSection, 'layout-block-inner')}>
      <div className={styles.topRow}>
        <span className="p-x">NEXT CASE STUDY</span>
        <span className="p-x">{nextProject.indexCode} / 05</span>
      </div>

      <Link
        href={nextProject.link}
        scroll={false}
        aria-label={`Next project: ${nextProject.title}`}
        className={styles.nextBanner}
      >
        <div className={styles.textSide}>
          <span className={styles.year}>{nextProject.date}</span>
          <h2 className="h1">
            <AppearByWords key={nextProject.id}>
              {nextProject.shortTitle || nextProject.title}
            </AppearByWords>
          </h2>
          <p className={styles.stackPreview}>
            {nextProject.languages.join(' · ')} —{' '}
            {nextProject.database.shortBadge}
          </p>
        </div>

        <div className={styles.thumbSide}>
          <Image
            src={nextProject.img}
            alt={nextProject.title}
            fill
            sizes="(max-width: 812px) 92vw, 38vw"
          />
        </div>
      </Link>
    </section>
  );
}

export default NextProject;
