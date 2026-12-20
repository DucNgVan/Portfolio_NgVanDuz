import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import styles from '@src/components/dom/navbar/styles/themeToggle.module.scss';

function ThemeToggle() {
  const router = useRouter();
  const [setFluidColor] = useStore(useShallow((state) => [state.setFluidColor]));
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const readTheme = () => {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'dark' || attr === 'light') return attr;
      try {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch (e) {
        // Ignore private browsing storage error
      }
      return 'light';
    };

    const initial = readTheme();
    setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);

    const observer = new MutationObserver(() => {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'dark' || current === 'light') {
        setTheme(current);
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => observer.disconnect();
  }, []);

  const handleToggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      // Ignore storage quota error
    }
    if (!router.pathname.startsWith('/projects/[')) {
      setFluidColor(next === 'dark' ? '#ff6a3d' : '#d7d7d4');
    }
  }, [theme, setFluidColor, router.pathname]);

  const isDark = mounted && theme === 'dark';

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={styles.toggleBtn}
      suppressHydrationWarning
    >
      <span className={styles.iconWrap} aria-hidden="true">
        {isDark ? (
          <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M12 2.8V5.2M12 18.8V21.2M2.8 12H5.2M18.8 12H21.2M5.5 5.5L7.2 7.2M16.8 16.8L18.5 18.5M18.5 5.5L16.8 7.2M7.2 16.8L5.5 18.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
            <path d="M20.2 14.8A8.3 8.3 0 0 1 9.2 3.8A8.5 8.5 0 1 0 20.2 14.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
    </button>
  );
}

export default ThemeToggle;
