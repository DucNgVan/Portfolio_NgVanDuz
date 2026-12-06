import { useEffect, useRef } from 'react';

import Link from 'next/link';
import clsx from 'clsx';
import footerLinks from '@src/components/dom/navbar/constants/footerLinks';
import gsap from 'gsap';
import menuLinks from '@src/components/dom/navbar/constants/menuLinks';
import projectsLinks from '@src/components/dom/navbar/constants/projectsLinks';
import styles from '@src/components/dom/navbar/styles/menuLinks.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useRouter } from 'next/router';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function MenuLinks() {
  const timeline = useRef(null);
  const closeBtnRef = useRef(null);
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen, lenis, setIsContactOpen] = useStore(useShallow((state) => [state.isMenuOpen, state.setIsMenuOpen, state.lenis, state.setIsContactOpen]));
  const menuRef = useRef();
  const menuLinksItemsRef = useRef([]);
  const router = useRouter();

  const setupMenuAnimation = (gsapTimeline, refs) => {
    const layout = document?.getElementById('layout');
    const scrollbar = document?.getElementById('scrollbar');
    const header = document?.querySelector('header');
    const mainEl = document?.querySelector('main');
    const validItems = refs.menuLinksItemsRef.current.filter(Boolean);

    if (refs.menuRef.current) {
      gsap.set(refs.menuRef.current, { pointerEvents: 'none', autoAlpha: 0 });
    }
    if (validItems.length > 0) {
      gsap.set(validItems, { x: '-100%' });
    }

    if (refs.menuRef.current) {
      gsapTimeline.to(refs.menuRef.current, { autoAlpha: 1, stagger: 0.01, pointerEvents: 'auto' }, 0);
    }
    if (validItems.length > 0) {
      gsapTimeline.to(validItems, { x: 0, stagger: 0.016, pointerEvents: 'auto' }, 0);
    }
    if (mainEl) {
      gsapTimeline.to(
        mainEl,
        {
          borderRadius: '1.3888888889vw',
          border: '2px solid #f0f4f1',
          scale: 0.9,
          pointerEvents: 'none',
          left: '-40vw',
        },
        0,
      );
    }
    if (layout) {
      gsapTimeline.to(layout, { opacity: isMobile ? 0.05 : 0.3, height: '90svh' }, 0);
    }
    if (scrollbar) {
      gsapTimeline.to(scrollbar, { opacity: 0, right: '46vw', scale: 0.9 }, 0);
    }
    if (header) {
      gsapTimeline.to(
        header,
        {
          autoAlpha: 0,
          x: '-40vw',
          y: isMobile ? '3vw' : '1.5vw',
          scale: 0.9,
        },
        0,
      );
    }
  };

  useEffect(() => {
    const refs = { menuRef, menuLinksItemsRef };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { duration: 0.92, ease: 'expo.inOut' },
      });
      timeline.current = tl;
      setupMenuAnimation(tl, refs);
    });

    return () => {
      ctx.revert();
      timeline.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  useEffect(() => {
    const tl = timeline.current;
    if (!tl) return undefined;
    if (isMenuOpen) {
      tl.play();
      const focusTimer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 120);
      return () => clearTimeout(focusTimer);
    }
    tl.reverse();
    return undefined;
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMenuOpen(false);
        lenis?.start();
        document.getElementById('menu-trigger-btn')?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, setIsMenuOpen, lenis]);

  const goToBottom = () => {
    setIsMenuOpen(false);

    setTimeout(() => {
      const mainElement = document.querySelector('main');
      const currentLenis = useStore.getState().lenis;
      if (mainElement && currentLenis) {
        const mainHeight = mainElement.scrollHeight;
        currentLenis.scrollTo(mainHeight, {
          duration: 1.5,
          force: true,
          easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
          onComplete: () => {
            currentLenis.start();
          },
        });
      }
    }, 850);
  };

  const renderMenuLinks = (links, refs, pathname) =>
    links.map((link, index) => (
      <div
        ref={(el) => {
          menuLinksItemsRef.current[index + 1] = el;
        }}
        key={link.title}
        className={clsx(styles.menuListItem, pathname === link.href && styles.menuListItemActive)}
      >
        {link.href !== undefined ? (
          <Link aria-label={`Go ${link.title}`} aria-current={pathname === link.href ? 'page' : undefined} scroll={false} href={link.href} onClick={() => setIsMenuOpen(false)}>
            <span>{link.title}</span>
          </Link>
        ) : (
          <span
            onClick={goToBottom}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                goToBottom();
              }
            }}
          >
            {link.title}
          </span>
        )}
      </div>
    ));

  return (
    <nav id="menu" ref={menuRef} aria-label="Main navigation" aria-hidden={!isMenuOpen} className={styles.menu}>
      <div data-lenis-prevent className={clsx(styles.menuWrapper, 'layout-block-inner')}>
        <div
          ref={(el) => {
            menuLinksItemsRef.current[0] = el;
          }}
          className={styles.menuList}
        >
          {renderMenuLinks(menuLinks, menuLinksItemsRef, router.pathname)}
        </div>
        <div
          ref={(el) => {
            menuLinksItemsRef.current[menuLinks.length + 2] = el;
          }}
          className={styles.menuList}
        >
          {projectsLinks.map((link, index) => (
            <div
              ref={(el) => {
                menuLinksItemsRef.current[menuLinks.length + index + 2] = el;
              }}
              key={link.title}
              className={styles.menuListItem}
            >
              <Link aria-label={`Go ${link.title}`} scroll={false} href={link.href} onClick={() => setIsMenuOpen(false)}>
                <span>{link.title}</span>
              </Link>
            </div>
          ))}
        </div>
        <div
          ref={(el) => {
            menuLinksItemsRef.current[menuLinks.length + projectsLinks.length + 3] = el;
          }}
          className={styles.menuList}
        >
          <div
            role="presentation"
            ref={(el) => {
              menuLinksItemsRef.current[menuLinks.length + projectsLinks.length + 3] = el;
            }}
            className={styles.menuListItem}
          >
            <Link
              aria-label="Send email"
              scroll={false}
              href="mailto:ducnva.wk@gmail.com"
              onClick={(e) => {
                e.preventDefault();
                setIsMenuOpen(false);
                setIsContactOpen(true);
              }}
            >
              <span>GET IN TOUCH</span>
            </Link>
          </div>
        </div>
        <div
          ref={(el) => {
            menuLinksItemsRef.current[menuLinks.length + projectsLinks.length + 4] = el;
          }}
          className={styles.menuList}
        >
          {footerLinks.map((link, index) => (
            <div
              ref={(el) => {
                menuLinksItemsRef.current[menuLinks.length + projectsLinks.length + index + 4] = el;
              }}
              key={link.title}
              className={styles.menuListItem}
            >
              <Link
                aria-label={`Find me on ${link.title}`}
                target={link.download ? undefined : '_blank'}
                rel={link.download ? undefined : 'noopener noreferrer'}
                scroll={false}
                href={link.href}
                download={link.download || undefined}
              >
                <span>{link.title}</span>
              </Link>
            </div>
          ))}
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          aria-label="Close menu"
          onClick={() => {
            setIsMenuOpen(false);
            lenis?.start();
            document.getElementById('menu-trigger-btn')?.focus();
          }}
          className={styles.menuClose}
        >
          <p aria-hidden="true">&#10005;</p>
        </button>
      </div>
    </nav>
  );
}

export default MenuLinks;
