/* eslint-disable jsx-a11y/label-has-associated-control */
import { useEffect, useRef, useState } from 'react';

export default function StealthLoginModal({ isOpen, onClose }) {
  const [key, setKey] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | error
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setKey('');
      setStatus('idle');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!key.trim()) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: key.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        window.location.href = '/admin';
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div
      role="presentation"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999999,
        background: 'rgba(5, 7, 13, 0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="stealth-modal-title"
        style={{
          width: '100%',
          maxWidth: '420px',
          background: '#0d111c',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
          color: '#f8fafc',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 10px #10b981',
              }}
            />
            <span
              id="stealth-modal-title"
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#94a3b8',
              }}
            >
              Master Access
            </span>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#64748b',
              fontSize: '1.2rem',
              cursor: 'pointer',
              padding: '0.2rem 0.5rem',
            }}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label
            htmlFor="master-key-input"
            style={{
              display: 'block',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: '#64748b',
              marginBottom: '0.6rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            Authentication Key
          </label>
          <input
            id="master-key-input"
            ref={inputRef}
            type="password"
            autoComplete="current-password"
            aria-invalid={status === 'error'}
            value={key}
            onChange={(e) => {
              setKey(e.target.value);
              if (status === 'error') setStatus('idle');
            }}
            placeholder="••••••••••••••••"
            style={{
              width: '100%',
              padding: '0.85rem 1rem',
              background: '#070a12',
              border: `1px solid ${status === 'error' ? '#ef4444' : 'rgba(255, 255, 255, 0.15)'}`,
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '1rem',
              fontFamily: 'monospace',
              outline: 'none',
              boxSizing: 'border-box',
              marginBottom: '1rem',
            }}
          />

          {status === 'error' && (
            <p
              role="alert"
              style={{
                margin: '-0.4rem 0 1rem 0',
                fontSize: '0.8rem',
                color: '#ef4444',
                fontWeight: 500,
              }}
            >
              Access Denied. Key incorrect.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            style={{
              width: '100%',
              padding: '0.85rem',
              background: '#1a1e3a',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '0.9rem',
              fontWeight: 700,
              cursor: status === 'loading' ? 'wait' : 'pointer',
              transition: 'background 0.2s',
            }}
          >
            {status === 'loading' ? 'Verifying...' : 'Unlock Portal'}
          </button>
        </form>
      </div>
    </div>
  );
}
