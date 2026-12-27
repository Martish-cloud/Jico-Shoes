import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../utils/format';

type KineticMode = 'chars' | 'words' | 'mask' | 'blur' | 'typewriter';

interface KineticTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  mode?: KineticMode;
  className?: string;
  delayMs?: number;
  staggerMs?: number;
  immediate?: boolean;
  triggerKey?: string | number;
  showCursor?: boolean;
}

/**
 * Deliberate, accessible kinetic typography component.
 * Content is always readable for screen readers (aria-label on container,
 * aria-hidden on animated glyph fragments) and degrades immediately under
 * prefers-reduced-motion or if IntersectionObserver is unavailable.
 */
export const KineticText: React.FC<KineticTextProps> = ({
  text,
  as = 'div',
  mode = 'words',
  className,
  delayMs = 0,
  staggerMs,
  immediate = false,
  triggerKey,
  showCursor = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => immediate);
  const [typedCount, setTypedCount] = useState(() =>
    mode === 'typewriter' ? (immediate ? 0 : text.length) : text.length,
  );

  // Trigger visibility either immediately on mount or on scroll intersection
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      setTypedCount(text.length);
      return;
    }

    if (immediate) {
      setVisible(false);
      const id = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setVisible(true));
      });
      return () => window.cancelAnimationFrame(id);
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, triggerKey, text.length]);

  // Typewriter stepping (only when mode === 'typewriter' and visible)
  useEffect(() => {
    if (mode !== 'typewriter') return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedCount(text.length);
      return;
    }
    if (!visible) {
      setTypedCount(0);
      return;
    }

    const stepMs = staggerMs ?? 32;
    let idx = 0;
    const cleanupRef = { current: () => {} };
    setTypedCount(0);

    const startTimeout = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        idx += 1;
        setTypedCount(idx);
        if (idx >= text.length) {
          window.clearInterval(interval);
        }
      }, stepMs);

      cleanupRef.current = () => window.clearInterval(interval);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimeout);
      cleanupRef.current();
    };
  }, [mode, visible, text, delayMs, staggerMs, triggerKey]);

  const renderSemantic = (content: React.ReactNode, extraClass?: string, ariaLabel?: string) => {
    const mergedClass = cn(extraClass, className);
    switch (as) {
      case 'h1':
        return (
          <h1 className={mergedClass} aria-label={ariaLabel}>
            {content}
          </h1>
        );
      case 'h2':
        return (
          <h2 className={mergedClass} aria-label={ariaLabel}>
            {content}
          </h2>
        );
      case 'h3':
        return (
          <h3 className={mergedClass} aria-label={ariaLabel}>
            {content}
          </h3>
        );
      case 'p':
        return (
          <p className={mergedClass} aria-label={ariaLabel}>
            {content}
          </p>
        );
      case 'span':
        return (
          <span className={mergedClass} aria-label={ariaLabel}>
            {content}
          </span>
        );
      default:
        return (
          <div className={mergedClass} aria-label={ariaLabel}>
            {content}
          </div>
        );
    }
  };

  if (mode === 'typewriter') {
    return (
      <div ref={ref} className="inline-flex">
        {renderSemantic(
          <span aria-hidden="true">
            {text.slice(0, typedCount)}
            {showCursor && (
              <span
                className={cn(
                  'inline-block w-[0.55ch] h-[0.95em] align-middle ml-1 bg-champagne',
                  typedCount >= text.length ? 'animate-blink opacity-70' : 'opacity-100',
                )}
              />
            )}
          </span>,
          'inline-flex items-center flex-wrap',
          text,
        )}
      </div>
    );
  }

  if (mode === 'mask') {
    return (
      <div ref={ref} className={as === 'span' ? 'inline-block' : 'block'}>
        {renderSemantic(
          <span className="kt-mask" aria-hidden="true">
            <span className="kt-mask-inner" style={{ transitionDelay: `${delayMs}ms` }}>
              {text}
            </span>
          </span>,
          visible ? 'kt-visible' : 'kt-hidden',
          text,
        )}
      </div>
    );
  }

  if (mode === 'blur') {
    return (
      <div
        ref={ref}
        className={cn('kt-blur', visible ? 'kt-visible' : 'kt-hidden', as === 'span' ? 'inline-block' : 'block')}
        style={{ transitionDelay: `${delayMs}ms` }}
      >
        {renderSemantic(text)}
      </div>
    );
  }

  if (mode === 'chars') {
    const gap = staggerMs ?? 28;
    const words = text.split(' ');
    let charCounter = 0;

    return (
      <div ref={ref} className={as === 'span' ? 'inline-block' : 'block'}>
        {renderSemantic(
          <span aria-hidden="true">
            {words.map((word, wIdx) => (
              <span
                key={`${word}-${wIdx}`}
                className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0"
              >
                {word.split('').map((ch, cIdx) => {
                  const delay = delayMs + charCounter * gap;
                  charCounter += 1;
                  return (
                    <span key={`${ch}-${cIdx}`} className="kt-mask">
                      <span className="kt-char" style={{ transitionDelay: `${delay}ms` }}>
                        {ch}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </span>,
          cn('perspective-stage', visible ? 'kt-visible' : 'kt-hidden'),
          text,
        )}
      </div>
    );
  }

  // Default: mode === 'words'
  const gap = staggerMs ?? 65;
  const words = text.split(' ');

  return (
    <div ref={ref} className={as === 'span' ? 'inline-block' : 'block'}>
      {renderSemantic(
        <span aria-hidden="true">
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} className="kt-mask mr-[0.26em] last:mr-0">
              <span className="kt-word" style={{ transitionDelay: `${delayMs + idx * gap}ms` }}>
                {word}
              </span>
            </span>
          ))}
        </span>,
        visible ? 'kt-visible' : 'kt-hidden',
        text,
      )}
    </div>
  );
};
