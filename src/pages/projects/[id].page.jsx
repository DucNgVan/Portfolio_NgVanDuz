/* eslint-disable react/jsx-props-no-spreading */
import { useEffect, useMemo } from 'react';
import CustomHead from '@src/components/dom/CustomHead';
import NextProject from '@src/pages/projects/components/nextProject/NextProject';
import ProjectDetails from '@src/pages/projects/components/projectDetails/ProjectDetails';
import ProjectImages from '@src/pages/projects/components/projectsImages/ProjectImages';
import clsx from 'clsx';
import { gsap } from 'gsap';
import projects from '@src/constants/projects';
import styles from '@src/pages/projects/project.module.scss';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function Page({ id }) {
  const [setFluidColor] = useStore(useShallow((state) => [state.setFluidColor]));

  const projectIndex = useMemo(
    () => projects.findIndex((project) => project.id === id),
    [id],
  );
  const currentProject = useMemo(
    () => projects[projectIndex] || projects[0],
    [projectIndex],
  );

  useEffect(() => {
    if (!currentProject) return undefined;

    const applyTheme = () => {
      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark' ||
        localStorage.getItem('theme') === 'dark';

      if (isDark) {
        gsap.set('html', {
          '--black': '#f0f4f1',
          '--white': '#111216',
          '--accentColor': '#1c1d22',
          '--fillColor': currentProject.fluidColor || '#ff6a3d',
          '--menuColor': '#28282b',
          '--menuFontColor': '#ffffff',
        });
      } else {
        gsap.set('html', {
          '--black': currentProject.primary,
          '--white': currentProject.secondary,
          '--accentColor': currentProject.accentColor,
          '--fillColor': currentProject.fillColor,
          '--menuColor': currentProject.menuColor,
          '--menuFontColor': currentProject.menuFontColor,
        });
      }
      setFluidColor(currentProject.fluidColor);
    };

    applyTheme();

    const observer = new MutationObserver(applyTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      observer.disconnect();
      [
        '--black',
        '--white',
        '--accentColor',
        '--fillColor',
        '--menuColor',
        '--menuFontColor',
      ].forEach((prop) => {
        document.documentElement.style.removeProperty(prop);
      });
      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark';
      setFluidColor(isDark ? '#ff6a3d' : '#d7d7d4');
    };
  }, [currentProject, setFluidColor]);

  const seo = useMemo(
    () => ({
      title: `${currentProject.title} — Nguyen Van Duc`,
      description: currentProject.tagline,
      keywords: [
        currentProject.title,
        ...currentProject.languages,
        ...currentProject.technologies,
      ],
    }),
    [currentProject],
  );

  const nextProject =
    projectIndex === projects.length - 1
      ? projects[0]
      : projects[projectIndex + 1];

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.root, 'layout-grid-inner')}>
        <div className={styles.leftContainer}>
          <ProjectDetails key={currentProject.id} project={currentProject} />
        </div>
        <div className={styles.rightContainer}>
          <ProjectImages key={currentProject.id} project={currentProject} />
        </div>
      </section>
      <NextProject key={`next-${nextProject.id}`} nextProject={nextProject} />
    </>
  );
}

export async function getStaticPaths() {
  const paths = projects.map((project) => ({ params: { id: project.id } }));
  return { paths, fallback: false };
}

export async function getStaticProps(context) {
  const { params } = context;
  return { props: { id: params.id } };
}

export default Page;
