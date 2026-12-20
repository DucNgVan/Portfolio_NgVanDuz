/* eslint-disable react/jsx-props-no-spreading */
import clsx from 'clsx';
import styles from './techIcons.module.scss';

/**
 * Official-geometry vector brand marks for languages, frameworks, databases, and cloud tools.
 * Zero external CDN dependencies, retina-crisp at any scale, and Light/Dark theme adaptive.
 */
export function TechIcon({ id, size = 16, className }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': 'true',
    className: clsx(styles.iconSvg, className),
  };

  switch (id) {
    case 'typescript':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path d="M12.6 12.1H10.1V19H8.3V12.1H5.8V10.6H12.6V12.1Z" fill="#FFFFFF" />
          <path
            d="M13.5 17.2C14.1 17.6 14.9 17.8 15.7 17.8C16.7 17.8 17.2 17.4 17.2 16.8C17.2 16.2 16.8 15.9 15.6 15.5C14.1 15 13.3 14.2 13.3 13C13.3 11.5 14.5 10.5 16.4 10.5C17.4 10.5 18.2 10.7 18.7 11L18.2 12.4C17.8 12.1 17.1 11.9 16.3 11.9C15.5 11.9 15.1 12.3 15.1 12.8C15.1 13.4 15.5 13.6 16.7 14.1C18.3 14.7 19 15.4 19 16.7C19 18.2 17.8 19.2 15.6 19.2C14.5 19.2 13.5 18.9 13 18.5L13.5 17.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <path d="M10.9 16.4C10.9 18.2 9.8 19.1 8.1 19.1C7.1 19.1 6.3 18.7 5.8 18.1L7 17C7.3 17.4 7.6 17.6 8.1 17.6C8.8 17.6 9.1 17.2 9.1 16.2V10.7H10.9V16.4Z" fill="#18181B" />
          <path
            d="M12.8 17.2C13.4 17.6 14.2 17.8 15 17.8C16 17.8 16.5 17.4 16.5 16.8C16.5 16.2 16.1 15.9 14.9 15.5C13.4 15 12.6 14.2 12.6 13C12.6 11.5 13.8 10.5 15.7 10.5C16.7 10.5 17.5 10.7 18 11L17.5 12.4C17.1 12.1 16.4 11.9 15.6 11.9C14.8 11.9 14.4 12.3 14.4 12.8C14.4 13.4 14.8 13.6 16 14.1C17.6 14.7 18.3 15.4 18.3 16.7C18.3 18.2 17.1 19.2 14.9 19.2C13.8 19.2 12.8 18.9 12.3 18.5L12.8 17.2Z"
            fill="#18181B"
          />
        </svg>
      );

    case 'python':
      return (
        <svg {...props}>
          <path
            d="M11.9 2.5C7.9 2.5 8.2 4.2 8.2 4.2L8.2 6.1H12.1V6.7H6.6C6.6 6.7 3.8 6.4 3.8 10.6C3.8 14.8 6.2 14.6 6.2 14.6H7.6V12.6C7.6 12.6 7.5 10.2 10 10.2H14C14 10.2 16.2 10.2 16.2 8V4.6C16.2 4.6 16.5 2.5 11.9 2.5ZM9.7 4.1C10.2 4.1 10.6 4.5 10.6 5C10.6 5.5 10.2 5.9 9.7 5.9C9.2 5.9 8.8 5.5 8.8 5C8.8 4.5 9.2 4.1 9.7 4.1Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5C16.1 21.5 15.8 19.8 15.8 19.8L15.8 17.9H11.9V17.3H17.4C17.4 17.3 20.2 17.6 20.2 13.4C20.2 9.2 17.8 9.4 17.8 9.4H16.4V11.4C16.4 11.4 16.5 13.8 14 13.8H10C10 13.8 7.8 13.8 7.8 16V19.4C7.8 19.4 7.5 21.5 12.1 21.5ZM14.3 19.9C13.8 19.9 13.4 19.5 13.4 19C13.4 18.5 13.8 18.1 14.3 18.1C14.8 18.1 15.2 18.5 15.2 19C15.2 19.5 14.8 19.9 14.3 19.9Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg {...props}>
          <path d="M12.6 3C11.4 4.8 13.8 5.9 12.4 8.2" stroke="#F89820" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M15.3 4.3C14.3 5.7 16.2 6.8 15 8.7" stroke="#F89820" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6.5 11H16.5V14.2C16.5 16.7 14.5 18.5 11.5 18.5C8.5 18.5 6.5 16.7 6.5 14.2V11Z" fill="#5382A1" />
          <path d="M16.5 11.8H18C19.2 11.8 20 12.6 20 13.8C20 15 19.2 15.8 18 15.8H16.5" stroke="#5382A1" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M5 20.3C8.5 21.4 14.8 21.4 18.5 20.1" stroke="#F89820" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'sql':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#336791" />
          <path d="M4.5 6V11.5C4.5 13.16 7.86 14.5 12 14.5C16.14 14.5 19.5 13.16 19.5 11.5V6" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M4.5 11.5V17.5C4.5 19.16 7.86 20.5 12 20.5C16.14 20.5 19.5 19.16 19.5 17.5V11.5" stroke="#336791" strokeWidth="1.6" />
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#38BDF8" strokeWidth="1.4" />
        </svg>
      );

    case 'glsl':
      return (
        <svg {...props}>
          <polygon points="12,2.5 21,7.5 21,16.5 12,21.5 3,16.5 3,7.5" fill="rgba(14,165,233,0.16)" stroke="#0EA5E9" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 2.5V12M12 12L21 7.5M12 12L3 7.5M12 12V21.5" stroke="#818CF8" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#38BDF8" />
        </svg>
      );

    case 'html5':
      return (
        <svg {...props}>
          <path d="M4 3L5.4 18.8L12 21L18.6 18.8L20 3H4Z" fill="#E34F26" />
          <path d="M12 4.5V19.4L17.3 17.7L18.4 4.5H12Z" fill="#EF652A" />
          <path d="M7.5 7.2H16.5L16.2 9.4H9.9L10.1 11.6H16L15.4 16.5L12 17.5L8.6 16.5L8.4 14H10.5L10.6 15.1L12 15.5L13.4 15.1L13.6 13.6H8.2L7.5 7.2Z" fill="#FFFFFF" />
        </svg>
      );

    case 'css3':
      return (
        <svg {...props}>
          <path d="M4 3L5.4 18.8L12 21L18.6 18.8L20 3H4Z" fill="#1572B6" />
          <path d="M12 4.5V19.4L17.3 17.7L18.4 4.5H12Z" fill="#33A9DC" />
          <path d="M7.6 7.2H16.4L16 11.2L15.4 16.5L12 17.5L8.6 16.5L8.4 14H10.5L10.6 15.1L12 15.5L13.4 15.1L13.6 13.4H8.8L9 11.4H13.8L14 9.3H7.8L7.6 7.2Z" fill="#FFFFFF" />
        </svg>
      );

    case 'xml':
      return (
        <svg {...props}>
          <rect x="2.5" y="4" width="19" height="16" rx="3" fill="rgba(249,115,22,0.14)" stroke="#F97316" strokeWidth="1.5" />
          <path d="M8.5 9L5.8 12L8.5 15" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 9L18.2 12L15.5 15" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.2 8.5L10.8 15.5" stroke="#FB923C" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'nextjs':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.6" className={styles.monoFill} />
          <path d="M8.7 16.2V8.2L16.5 18.2" className={styles.monoStroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.2 8.2V13.3" className={styles.monoStroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'react':
    case 'reactnative':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.05" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      );

    case 'threejs':
      return (
        <svg {...props}>
          <polygon points="4,4.5 20.5,9.5 8.5,20.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="8.2,12.2 14.3,14 10.2,17.7" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M12.2 7L14.3 14M6.2 12.4L12.2 7" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );

    case 'vue':
      return (
        <svg {...props}>
          <path d="M2.5 4.5H6.8L12 13.5L17.2 4.5H21.5L12 20.8L2.5 4.5Z" fill="#42B883" />
          <path d="M6.8 4.5H10.1L12 7.8L13.9 4.5H17.2L12 13.5L6.8 4.5Z" fill="#35495E" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg {...props}>
          <path
            d="M12 6.2C9.2 6.2 7.45 7.6 6.75 10.4C7.8 9 9.02 8.48 10.42 8.83C11.22 9.03 11.79 9.61 12.42 10.25C13.45 11.3 14.65 12.5 17.25 12.5C20.05 12.5 21.8 11.1 22.5 8.3C21.45 9.7 20.23 10.22 18.83 9.87C18.03 9.67 17.46 9.09 16.83 8.45C15.8 7.4 14.6 6.2 12 6.2ZM6.75 12.5C3.95 12.5 2.2 13.9 1.5 16.7C2.55 15.3 3.77 14.78 5.17 15.13C5.97 15.33 6.54 15.91 7.17 16.55C8.2 17.6 9.4 18.8 12 18.8C14.8 18.8 16.55 17.4 17.25 14.6C16.2 16 14.98 16.52 13.58 16.17C12.78 15.97 12.21 15.39 11.58 14.75C10.55 13.7 9.35 12.5 6.75 12.5Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'framer':
      return (
        <svg {...props}>
          <path d="M5 3H19V9H12L5 3Z" fill="#0099FF" />
          <path d="M5 9H12L19 15H5V9Z" fill="#0055FF" />
          <path d="M5 15H12V21L5 15Z" fill="#A855F7" />
        </svg>
      );

    case 'gsap':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" fill="#88CE02" />
          <path d="M7.8 14.6C9.2 10.2 12.4 8.2 16.2 8.4C14.7 11.6 12.4 14.4 9.5 15.7" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15.7" cy="14.5" r="1.6" fill="#0F172A" />
        </svg>
      );

    case 'vite':
      return (
        <svg {...props}>
          <path d="M21 5.2L12.4 20.6C12.2 21 11.6 21 11.4 20.6L3 5.2C2.8 4.8 3.1 4.3 3.6 4.4L12 5.9L20.4 4.4C20.9 4.3 21.2 4.8 21 5.2Z" fill="#646CFF" />
          <path d="M15.8 3.2L9.8 4.4L8.8 12L11.6 11.4L10.8 16.8L16.4 8.8L13.3 9.4L15.8 3.2Z" fill="#FFD62E" />
        </svg>
      );

    case 'axios':
      return (
        <svg {...props}>
          <path d="M11.3 4.5V19.5L7.2 15.4" stroke="#5A29E4" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.7 19.5V4.5L16.8 8.6" stroke="#8B5CF6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'cloudinary':
      return (
        <svg {...props}>
          <path
            d="M7 18.2H17.3C19.6 18.2 21.2 16.6 21.2 14.5C21.2 12.6 19.9 11.1 18.1 10.8C17.6 7.7 15 5.5 11.8 5.5C8.5 5.5 5.8 8 5.5 11.2C3.9 11.7 2.8 13.1 2.8 14.8C2.8 16.7 4.4 18.2 7 18.2Z"
            fill="#3448C5"
          />
          <path d="M12 15.5V10M12 10L9.5 12.4M12 10L14.5 12.4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...props}>
          <path d="M12 2.4L20.3 7.2V16.8L12 21.6L3.7 16.8V7.2L12 2.4Z" fill="#5FA04E" />
          <path d="M9.4 15.2V8.8L14.6 15.2V8.8" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'express':
      return (
        <svg {...props}>
          <rect x="2.2" y="4.5" width="19.6" height="15" rx="3.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6.2 12H10.5C10.5 10.3 9.5 9.2 8.2 9.2C6.8 9.2 5.9 10.3 5.9 12C5.9 13.7 6.9 14.8 8.4 14.8C9.3 14.8 10 14.5 10.5 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 9.5L17.6 14.6M17.6 9.5L13 14.6" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...props}>
          <path
            d="M17.2 4.6C15.5 3.4 13.5 3.6 12 4.7C10.5 3.6 8.5 3.4 6.8 4.6C4.8 6 4.4 9.1 5.4 12.1C6.2 14.5 8 16.2 9.8 16.5C10.2 18.4 11.4 20.4 13.4 20.6C15.2 20.8 16.1 19.6 16.1 18.3C16.1 17.5 15.4 17 14.8 17.4C14.3 17.7 14.4 18.4 13.7 18.6C12.7 18.8 12.2 17.2 12.2 15.7C14.8 15.9 17.6 14.4 18.6 11.9C19.6 9.1 19.2 6 17.2 4.6Z"
            fill="#4169E1"
          />
          <circle cx="9.6" cy="9.2" r="1.15" fill="#FFFFFF" />
          <circle cx="14.4" cy="9.2" r="1.15" fill="#FFFFFF" />
          <path d="M12 10.5V15.5" stroke="#FFFFFF" strokeWidth="1.35" strokeLinecap="round" opacity="0.85" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg {...props}>
          <path d="M12.2 2.5C12.2 2.5 17.8 7.2 17.8 13.1C17.8 17.4 14.4 19.6 12.7 20.4L12.1 22H11.5L11.2 20.4C9.5 19.6 6.2 17.4 6.2 13.1C6.2 7.2 11.8 2.5 12.2 2.5Z" fill="#47A248" />
          <path d="M12 4.2V19.6" stroke="#B8F0B9" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'redis':
      return (
        <svg {...props}>
          <path d="M12 4.2L20.5 7.8L12 11.4L3.5 7.8L12 4.2Z" fill="#FF4438" />
          <path d="M3.5 12L12 15.6L20.5 12" stroke="#D82C20" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 16L12 19.6L20.5 16" stroke="#A61D14" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="7.8" r="1.25" fill="#FFFFFF" />
        </svg>
      );

    case 'docker':
      return (
        <svg {...props}>
          <rect x="6.5" y="9.2" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
          <rect x="9.6" y="9.2" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
          <rect x="12.7" y="9.2" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
          <rect x="9.6" y="6.4" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
          <rect x="12.7" y="6.4" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
          <path
            d="M21.4 11.8C20.5 11.2 19.2 11.2 18.4 11.5C18.2 10.4 17.5 9.6 16.7 9.1C16 10.1 16 11.4 16.5 12.4H3C2.8 15.9 5.2 18.8 10.2 18.8C15.1 18.8 18.6 16.5 19.8 13.5C20.6 13.5 21.3 13 21.4 11.8Z"
            fill="#2496ED"
          />
          <circle cx="7.4" cy="15.2" r="0.9" fill="#FFFFFF" />
        </svg>
      );

    case 'jwt':
      return (
        <svg {...props}>
          <path d="M12 3V9M12 15V21" stroke="#D63AFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M4.2 7.5L9.4 10.5M14.6 13.5L19.8 16.5" stroke="#00B9F1" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M19.8 7.5L14.6 10.5M9.4 13.5L4.2 16.5" stroke="#FB015B" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'knex':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#E16426" />
          <path d="M8.5 7.5V16.5M8.5 12L14.8 7.5M10.6 10.5L15.4 16.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'android':
      return (
        <svg {...props}>
          <path d="M7.5 6.8L5.9 4.2M16.5 6.8L18.1 4.2" stroke="#3DDC84" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4.5 14.2C4.5 9.8 7.8 6.5 12 6.5C16.2 6.5 19.5 9.8 19.5 14.2V16.5C19.5 17.3 18.8 18 18 18H6C5.2 18 4.5 17.3 4.5 16.5V14.2Z" fill="#3DDC84" />
          <circle cx="9.2" cy="12" r="1.1" fill="#0F172A" />
          <circle cx="14.8" cy="12" r="1.1" fill="#0F172A" />
        </svg>
      );

    case 'material':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.2" fill="#6750A4" />
          <rect x="6.8" y="6.8" width="10.4" height="10.4" fill="#D0BCFF" />
          <polygon points="6.8,6.8 17.2,6.8 12,17.2" fill="#FFFFFF" />
        </svg>
      );

    case 'mapbox':
      return (
        <svg {...props}>
          <path d="M12 2.5C7.3 2.5 3.5 6.3 3.5 11C3.5 16.5 12 21.8 12 21.8C12 21.8 20.5 16.5 20.5 11C20.5 6.3 16.7 2.5 12 2.5Z" fill="#4264FB" />
          <path d="M12 6.8L13.3 9.7L16.2 11L13.3 12.3L12 15.2L10.7 12.3L7.8 11L10.7 9.7L12 6.8Z" fill="#FFFFFF" />
        </svg>
      );

    case 'googlemaps':
      return (
        <svg {...props}>
          <path d="M12 2.5C7.8 2.5 4.5 5.8 4.5 10C4.5 14.8 12 21.5 12 21.5C12 21.5 19.5 14.8 19.5 10C19.5 5.8 16.2 2.5 12 2.5Z" fill="#34A853" />
          <path d="M12 2.5C7.8 2.5 4.5 5.8 4.5 10C4.5 11.4 5 12.8 5.9 14.2L12 10V2.5Z" fill="#EA4335" />
          <path d="M12 2.5V10L18.1 14.2C19 12.8 19.5 11.4 19.5 10C19.5 5.8 16.2 2.5 12 2.5Z" fill="#4285F4" />
          <circle cx="12" cy="10" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'firebase':
      return (
        <svg {...props}>
          <path d="M5.5 17.5L8.2 4.3C8.3 3.8 9 3.7 9.3 4.2L12.1 9.5L5.5 17.5Z" fill="#FFA000" />
          <path d="M5.5 17.5L15.1 8.2C15.5 7.8 16.2 8 16.3 8.6L18.5 17.5L12 21.2L5.5 17.5Z" fill="#FFCA28" />
          <path d="M5.5 17.5L12.1 9.5L14.2 13.5L5.5 17.5Z" fill="#F57C00" />
        </svg>
      );

    case 'sharepoint':
      return (
        <svg {...props}>
          <circle cx="14.5" cy="8.5" r="5" fill="#036C70" />
          <circle cx="16.5" cy="14.8" r="4.2" fill="#1A9BA1" />
          <circle cx="12.2" cy="17.8" r="3.4" fill="#37C6D0" />
          <rect x="3" y="7" width="10.2" height="10.2" rx="2" fill="#038387" />
          <path
            d="M6.4 14C6.9 14.4 7.5 14.6 8.2 14.6C9 14.6 9.5 14.2 9.5 13.6C9.5 13.1 9.1 12.8 8.1 12.5C6.9 12.1 6.3 11.5 6.3 10.6C6.3 9.5 7.2 8.8 8.6 8.8C9.3 8.8 9.9 9 10.3 9.3L9.9 10.4C9.5 10.1 9 10 8.5 10C7.8 10 7.5 10.3 7.5 10.6C7.5 11.1 7.9 11.3 8.8 11.6C10.1 12 10.7 12.6 10.7 13.6C10.7 14.8 9.8 15.6 8.1 15.6C7.2 15.6 6.4 15.3 6 15L6.4 14Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'powerautomate':
      return (
        <svg {...props}>
          <path d="M3.5 6.2H13.5L19.5 12L13.5 17.8H3.5L9.5 12L3.5 6.2Z" fill="#0066FF" />
          <path d="M9.5 12L13.5 6.2L19.5 12L13.5 17.8L9.5 12Z" fill="#38BDF8" opacity="0.88" />
        </svg>
      );

    case 'powerfx':
      return (
        <svg {...props}>
          <rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#742774" />
          <path d="M9.6 8C8.3 8 7.8 8.8 7.8 10.1V16.5M6.4 11.3H9.8" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M12.3 11.3L16.5 16.3M16.5 11.3L12.3 16.3" stroke="#E9D5FF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'microsoft365':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="8.3" height="8.3" rx="1.4" fill="#F25022" />
          <rect x="12.7" y="3" width="8.3" height="8.3" rx="1.4" fill="#7FBA00" />
          <rect x="3" y="12.7" width="8.3" height="8.3" rx="1.4" fill="#00A4EF" />
          <rect x="12.7" y="12.7" width="8.3" height="8.3" rx="1.4" fill="#FFB900" />
        </svg>
      );

    case 'json':
      return (
        <svg {...props}>
          <path d="M8.5 5C6.8 5 6.5 6 6.5 7.4V9.8C6.5 11 5.6 11.7 4.5 12C5.6 12.3 6.5 13 6.5 14.2V16.6C6.5 18 6.8 19 8.5 19" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M15.5 5C17.2 5 17.5 6 17.5 7.4V9.8C17.5 11 18.4 11.7 19.5 12C18.4 12.3 17.5 13 17.5 14.2V16.6C17.5 18 17.2 19 15.5 19" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.4" fill="#F59E0B" />
        </svg>
      );

    case 'git':
      return (
        <svg {...props}>
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
          <circle cx="15.3" cy="11.8" r="1.4" fill="#FFFFFF" />
          <path d="M12 9.8V14.2M12.9 9.3L14.4 10.9" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'github':
      return (
        <svg {...props}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.76 9 21.02C9.48 21.1 9.65 20.81 9.65 20.56C9.65 20.33 9.64 19.58 9.64 18.78C7 19.35 6.44 17.66 6.44 17.66C6.01 16.56 5.39 16.27 5.39 16.27C4.53 15.69 5.45 15.7 5.45 15.7C6.4 15.77 6.9 16.68 6.9 16.68C7.75 18.13 9.13 17.71 9.68 17.47C9.77 16.86 10.01 16.44 10.28 16.2C8.17 15.96 5.95 15.14 5.95 11.5C5.95 10.46 6.32 9.61 6.93 8.95C6.83 8.71 6.51 7.74 7.02 6.43C7.02 6.43 7.82 6.17 9.64 7.4C10.4 7.19 11.21 7.08 12.01 7.08C12.81 7.08 13.62 7.19 14.38 7.4C16.2 6.17 17 6.43 17 6.43C17.51 7.74 17.19 8.71 17.09 8.95C17.7 9.61 18.07 10.46 18.07 11.5C18.07 15.15 15.85 15.95 13.73 16.19C14.07 16.48 14.37 17.06 14.37 17.95C14.37 19.22 14.36 20.24 14.36 20.56C14.36 20.81 14.53 21.11 15.02 21.02C18.78 19.76 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'vercel':
      return (
        <svg {...props}>
          <polygon points="12,4 21,19.5 3,19.5" fill="currentColor" />
        </svg>
      );

    case 'gps':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="5.5" stroke="#10B981" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="2" fill="#10B981" />
          <path d="M12 3V6M12 18V21M3 12H6M18 12H21" stroke="#10B981" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'bi':
      return (
        <svg {...props}>
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#3B82F6" />
          <rect x="10.25" y="9" width="3.5" height="11" rx="1" fill="#6366F1" />
          <rect x="16.5" y="5" width="3.5" height="15" rx="1" fill="#0EA5E9" />
        </svg>
      );

    case 'workflow':
      return (
        <svg {...props}>
          <circle cx="6" cy="7" r="2.6" stroke="#0EA5E9" strokeWidth="1.7" />
          <circle cx="18" cy="7" r="2.6" stroke="#6366F1" strokeWidth="1.7" />
          <circle cx="12" cy="17.5" r="2.6" stroke="#10B981" strokeWidth="1.7" />
          <path d="M8.6 7H15.4M7.2 9.3L10.7 15.2M16.8 9.3L13.3 15.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
        </svg>
      );

    case 'leadership':
      return (
        <svg {...props}>
          <path d="M12 3.5L14.3 8.2L19.5 8.9L15.7 12.6L16.6 17.8L12 15.3L7.4 17.8L8.3 12.6L4.5 8.9L9.7 8.2L12 3.5Z" fill="#F59E0B" />
        </svg>
      );

    default:
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="3.5" stroke="#6366F1" strokeWidth="1.6" />
          <path d="M8.5 9.5L6 12L8.5 14.5M15.5 9.5L18 12L15.5 14.5" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

const TECH_RULES = [
  { match: /next\.?js/i, id: 'nextjs', short: 'Next.js', color: '#94A3B8' },
  { match: /react\s*native/i, id: 'reactnative', short: 'React Native', color: '#38BDF8' },
  { match: /react/i, id: 'react', short: 'React', color: '#38BDF8' },
  { match: /three\.?js/i, id: 'threejs', short: 'Three.js', color: '#94A3B8' },
  { match: /glsl|webgl|shader/i, id: 'glsl', short: 'WebGL / GLSL', color: '#0EA5E9' },
  { match: /typescript/i, id: 'typescript', short: 'TypeScript', color: '#3178C6' },
  { match: /javascript|es6/i, id: 'javascript', short: 'JavaScript', color: '#EAB308' },
  { match: /python/i, id: 'python', short: 'Python', color: '#3776AB' },
  { match: /vue\s*router/i, id: 'vue', short: 'Vue Router', color: '#42B883' },
  { match: /vue/i, id: 'vue', short: 'Vue 3', color: '#42B883' },
  { match: /tailwind/i, id: 'tailwind', short: 'Tailwind CSS', color: '#06B6D4' },
  { match: /framer/i, id: 'framer', short: 'Framer Motion', color: '#0055FF' },
  { match: /gsap|lenis/i, id: 'gsap', short: 'GSAP', color: '#88CE02' },
  { match: /vite/i, id: 'vite', short: 'Vite', color: '#646CFF' },
  { match: /axios/i, id: 'axios', short: 'Axios', color: '#5A29E4' },
  { match: /cloudinary/i, id: 'cloudinary', short: 'Cloudinary', color: '#3448C5' },
  { match: /node\.?js/i, id: 'nodejs', short: 'Node.js', color: '#5FA04E' },
  { match: /express/i, id: 'express', short: 'Express', color: '#94A3B8' },
  { match: /postgres/i, id: 'postgresql', short: 'PostgreSQL 16', color: '#4169E1' },
  { match: /mongo|mongoose/i, id: 'mongodb', short: 'MongoDB', color: '#47A248' },
  { match: /redis/i, id: 'redis', short: 'Redis 7', color: '#FF4438' },
  { match: /docker/i, id: 'docker', short: 'Docker', color: '#2496ED' },
  { match: /jwt|rbac/i, id: 'jwt', short: 'JWT & RBAC', color: '#D63AFF' },
  { match: /knex/i, id: 'knex', short: 'Knex.js', color: '#E16426' },
  { match: /android/i, id: 'android', short: 'Android SDK', color: '#3DDC84' },
  { match: /java/i, id: 'java', short: 'Java', color: '#F89820' },
  { match: /material/i, id: 'material', short: 'Material 3', color: '#8B5CF6' },
  { match: /mapbox/i, id: 'mapbox', short: 'Mapbox', color: '#4264FB' },
  { match: /google\s*maps|amadeus/i, id: 'googlemaps', short: 'Google Maps', color: '#34A853' },
  { match: /fusedlocation|gps/i, id: 'gps', short: 'GPS Location', color: '#10B981' },
  { match: /firestore/i, id: 'firebase', short: 'Cloud Firestore', color: '#F59E0B' },
  { match: /firebase/i, id: 'firebase', short: 'Firebase', color: '#F59E0B' },
  { match: /sharepoint.*json|json/i, id: 'json', short: 'JSON Formatting', color: '#F59E0B' },
  { match: /sharepoint/i, id: 'sharepoint', short: 'SharePoint', color: '#038387' },
  { match: /power\s*automate/i, id: 'powerautomate', short: 'Power Automate', color: '#0066FF' },
  { match: /power\s*fx/i, id: 'powerfx', short: 'Power Fx', color: '#A855F7' },
  { match: /microsoft\s*365|m365/i, id: 'microsoft365', short: 'Microsoft 365', color: '#00A4EF' },
  { match: /bi|dashboard/i, id: 'bi', short: 'BI Dashboards', color: '#3B82F6' },
  { match: /workflow|approval/i, id: 'workflow', short: 'Workflow Flows', color: '#0EA5E9' },
  { match: /sql/i, id: 'sql', short: 'SQL', color: '#38BDF8' },
  { match: /html/i, id: 'html5', short: 'HTML5 & CSS3', color: '#E34F26' },
  { match: /css/i, id: 'css3', short: 'CSS3', color: '#1572B6' },
  { match: /xml/i, id: 'xml', short: 'XML Layouts', color: '#F97316' },
  { match: /git\b/i, id: 'git', short: 'Git', color: '#F05032' },
  { match: /github/i, id: 'github', short: 'GitHub', color: '#94A3B8' },
  { match: /vercel/i, id: 'vercel', short: 'Vercel', color: '#94A3B8' },
  { match: /mentor|president|leader/i, id: 'leadership', short: 'Leadership', color: '#F59E0B' },
];

/**
 * Resolves any raw technology/language label into its matched icon id, clean concise display label,
 * full descriptive text (for tooltip/a11y), and brand accent color.
 */
export function resolveTechMeta(rawLabel, customShort) {
  const text = String(rawLabel || '').trim();
  const isJavaAndroidLang = /^java\s*\(android/i.test(text);
  if (isJavaAndroidLang) {
    return {
      id: 'java',
      shortLabel: customShort || 'Java',
      fullLabel: text,
      color: '#F89820',
    };
  }

  const found = TECH_RULES.find((rule) => rule.match.test(text));
  if (found) {
    // Preserve key version numbers if clean and short
    let display = customShort || found.short;
    if (!customShort) {
      if (/next\.js\s*14/i.test(text)) display = 'Next.js 14';
      else if (/react\s*18/i.test(text)) display = 'React 18';
      else if (/vite\s*5/i.test(text)) display = 'Vite 5';
      else if (/vue.*sfc/i.test(text)) display = 'Vue 3 SFC';
      else if (/firebase\s*auth/i.test(text)) display = 'Firebase Auth';
      else if (/docker\s*compose/i.test(text)) display = 'Docker Compose';
      else if (/sharepoint.*list/i.test(text)) display = 'SharePoint Lists';
    }
    return {
      id: found.id,
      shortLabel: display,
      fullLabel: text,
      color: found.color,
    };
  }

  return {
    id: 'code',
    shortLabel: customShort || text,
    fullLabel: text,
    color: '#6366F1',
  };
}

/**
 * Extracts crisp database/storage badge metadata from a project's `database` object.
 */
export function resolveDatabaseBadges(database) {
  if (!database) return [];
  const engines = Array.isArray(database.engines) && database.engines.length > 0 ? database.engines : [database.shortBadge];

  return engines.slice(0, 3).map((eng) => {
    const meta = resolveTechMeta(eng);
    let label = meta.shortLabel;
    if (/28\s*normalized|3nf/i.test(eng)) label = 'PostgreSQL 16 (3NF)';
    else if (/mongodb\s*atlas\s*7/i.test(eng)) label = 'MongoDB 7';
    else if (/mongoose/i.test(eng)) label = 'Mongoose 7';
    else if (/redis/i.test(eng)) label = 'Redis 7';
    else if (/offline\s*persistence/i.test(eng)) label = 'Offline Cache';
    else if (/firestore/i.test(eng)) label = 'Cloud Firestore';
    else if (/document\s*librar/i.test(eng)) label = 'Doc Libraries';
    else if (/identity|rbac/i.test(eng)) label = 'M365 RBAC';
    return {
      ...meta,
      shortLabel: label,
      fullLabel: eng,
    };
  });
}

/**
 * Compact, high-contrast tech pill with official vector logo.
 * Adheres to UI/UX Pro Max compact label overflow & contrast guidelines.
 */
export function TechBadge({ label, id, shortLabel, size = 'sm', variant = 'default', className }) {
  const meta = id
    ? {
        id,
        shortLabel: shortLabel || label,
        fullLabel: label || shortLabel,
        color: TECH_RULES.find((r) => r.id === id)?.color || '#6366F1',
      }
    : resolveTechMeta(label, shortLabel);

  const iconSizeMap = { lg: 20, md: 16, sm: 14 };
  const iconSize = iconSizeMap[size] || 14;

  return (
    <span
      className={clsx(styles.badge, styles[`badge_${size}`], styles[`variant_${variant}`], className)}
      style={{ '--brand-accent': meta.color }}
      title={meta.fullLabel !== meta.shortLabel ? meta.fullLabel : undefined}
    >
      <TechIcon id={meta.id} size={iconSize} className={styles.badgeIcon} />
      <span className={styles.badgeText}>{meta.shortLabel}</span>
    </span>
  );
}
