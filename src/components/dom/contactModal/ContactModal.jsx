/* eslint-disable jsx-a11y/label-has-associated-control */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import styles from './contactModal.module.scss';

const TARGET_EMAIL = 'ducnva.wk@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactModal() {
  const [isContactOpen, setIsContactOpen] = useStore(useShallow((state) => [state.isContactOpen, state.setIsContactOpen]));

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [copied, setCopied] = useState(false);

  const modalRef = useRef(null);
  const nameInputRef = useRef(null);
  const errorBannerRef = useRef(null);
  const openerRef = useRef(null);

  const handleClose = useCallback(() => {
    setIsContactOpen(false);
    const opener = openerRef.current;
    if (opener && typeof opener.focus === 'function') {
      setTimeout(() => opener.focus(), 50);
    }
    // Reset transient status after close animation finishes (keep typed input unless sent)
    setTimeout(() => {
      setStatus((prev) => (prev === 'success' ? 'idle' : prev));
      setErrorMessage('');
      setFieldErrors({});
    }, 300);
  }, [setIsContactOpen]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [handleClose],
  );

  useEffect(() => {
    if (isContactOpen) {
      openerRef.current = document.activeElement;
      window.addEventListener('keydown', handleKeyDown);
      const focusTimer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 60);
      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    return undefined;
  }, [isContactOpen, handleKeyDown]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(TARGET_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) nextErrors.message = 'Please enter your message.';

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatus('error');
      setErrorMessage('Please check the highlighted required fields below.');
      setTimeout(() => errorBannerRef.current?.focus(), 20);
      return;
    }

    setFieldErrors({});
    setStatus('submitting');
    setErrorMessage('');

    try {
      // 1. Try our Next.js API endpoint first
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: 'General Inquiry',
          message: '',
        });
        return;
      }

      // 2. Direct fallback to FormSubmit AJAX endpoint if API proxy fails
      const directRes = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `[Portfolio Contact] ${formData.subject} from ${formData.name}`,
          message: formData.message,
          _captcha: 'false',
        }),
      });

      const directData = await directRes.json().catch(() => ({}));
      if (directRes.ok && (directData.success === 'true' || directData.success === true || directData.message?.includes('Activation'))) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: 'General Inquiry',
          message: '',
        });
        return;
      }

      throw new Error(data.message || directData.message || 'Unable to deliver message right now.');
    } catch (err) {
      setStatus('error');
      setErrorMessage('Could not send automatically. You can copy my email below or open your mail app directly.');
      setTimeout(() => errorBannerRef.current?.focus(), 20);
    }
  };

  if (!isContactOpen) return null;

  return (
    <div
      data-lenis-prevent
      role="presentation"
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" aria-describedby="contact-modal-subtitle" className={styles.modal}>
        <header className={styles.header}>
          <div className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" /> Available for projects &amp; opportunities
          </div>
          <h2 id="contact-modal-title" className={styles.title}>
            Send a Fast Email
          </h2>
          <p id="contact-modal-subtitle" className={styles.subtitle}>
            Write your message directly below — it will be delivered straight to my personal inbox!
          </p>
          <button type="button" className={styles.closeBtn} onClick={handleClose} aria-label="Close modal">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        {status === 'success' ? (
          <div className={styles.successScreen} role="status" aria-live="polite">
            <div className={styles.successIcon} aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3>Message Sent!</h3>
            <p>
              Thank you for getting in touch! Your message has been sent directly to <strong>{TARGET_EMAIL}</strong>. I usually reply within 24 hours.
            </p>
            <button type="button" className={styles.doneBtn} onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {status === 'error' && errorMessage ? (
              <div ref={errorBannerRef} tabIndex={-1} role="alert" className={styles.errorBanner}>
                {errorMessage}
              </div>
            ) : null}

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="contact-name">Your Name *</label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. Alex Johnson"
                  required
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === 'submitting'}
                />
                {fieldErrors.name && (
                  <span id="contact-name-error" className={styles.fieldError}>
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email">Your Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="e.g. alex@example.com"
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === 'submitting'}
                />
                {fieldErrors.email && (
                  <span id="contact-email-error" className={styles.fieldError}>
                    {fieldErrors.email}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-subject">Subject</label>
              <select id="contact-subject" name="subject" value={formData.subject} onChange={handleChange} disabled={status === 'submitting'}>
                <option value="Project Collaboration">Project Collaboration</option>
                <option value="Job / Freelance Opportunity">Job / Freelance Opportunity</option>
                <option value="Technical Consultation">Technical Consultation</option>
                <option value="General Inquiry">General Inquiry / Say Hello</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about your project, idea, or inquiry..."
                required
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                value={formData.message}
                onChange={handleChange}
                disabled={status === 'submitting'}
              />
              {fieldErrors.message && (
                <span id="contact-message-error" className={styles.fieldError}>
                  {fieldErrors.message}
                </span>
              )}
            </div>

            <div className={styles.footerActions}>
              <div className={styles.directEmail}>
                <span>{TARGET_EMAIL}</span>
                <button type="button" onClick={handleCopyEmail} className={styles.copyBtn} aria-label="Copy email address" aria-live="polite">
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={status === 'submitting'}>
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                {status !== 'submitting' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ContactModal;
