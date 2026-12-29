import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Image } from './Image/Image';
import { ListRow } from './ListRow/ListRow';
import { getLocale } from '../utils/locale';
import './ReviewCarousel.css';

const STARS = [0, 1, 2, 3, 4];
const MAX_REVIEW_EXCERPT_LENGTH = 140;
const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?sca_esv=c94f0ac440078868&sxsrf=AKL5yDhmyJBB2IcrKfCwi50WHeH4y2TE3g:1798562778416&q=leggero+tours&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c0e7KWkTxV3MQxOrmV1vXqldRq9rSy-9lAMnltUgalNwzbsYJVGyuAuuq5XECHwehNjRY3M%3D&uds=AE2AFgb4kutdvXPhFoGWZfg-j3pKCVUsyt4ZGI3MGaGPPd-gGccgJTcUzdLyWoQeAbAyAnAD8e2LZC1j0lrhYfFLSS_O-EVcBDleRTJyYCeSztTzQ2UE_Gs&sa=X&ved=2ahUKEwjUuI28iPmYAxUYhv0HHVRPGbIQ3PALegQILxAF&biw=931&bih=1657&dpr=1.1';

function getReviewExcerpt(text) {
  const review = String(text || '').trim().replace(/\s+/g, ' ');
  if (review.length <= MAX_REVIEW_EXCERPT_LENGTH) return review;

  const lastSpace = review.lastIndexOf(' ', MAX_REVIEW_EXCERPT_LENGTH - 1);
  const excerptEnd = lastSpace > 0 ? lastSpace : MAX_REVIEW_EXCERPT_LENGTH;
  return `${review.slice(0, excerptEnd).trimEnd()}…`;
}

function StarIcon({ filled = true }) {
  return (
    <svg className="reviews__star" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill={filled ? '#ff9d2e' : 'rgba(255, 157, 46, 0.22)'}
        d="M12 2.4l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.36l-5.87 3.08 1.12-6.53-4.74-4.62 6.56-.95L12 2.4z"
      />
    </svg>
  );
}

export function ReviewCarousel({
  lang = 'en',
  title,
  ratingLabel,
  reviews,
  googleReviewUrl = GOOGLE_REVIEWS_URL,
  googleReviewLabel,
  autoScrollSpeed = 42,
  resumeDelay = 1200,
  className = '',
}) {
  const localizedCopy = getLocale(lang).reviewCarousel || getLocale('en').reviewCarousel;
  const normalizedReviews = useMemo(
    () => (reviews || localizedCopy.reviews || []).map((item) => ({
        ...item,
        author: item.author || item.name || '',
        quote: getReviewExcerpt(item.quote || item.text || ''),
      })),
    [localizedCopy.reviews, reviews],
  );
  const resolvedTitle = title || localizedCopy.title || getLocale('en').reviewCarousel.title;
  const resolvedRatingLabel = ratingLabel || localizedCopy.ratingLabel || '5.0 / 5';
  const resolvedGoogleReviewLabel = googleReviewLabel
    || localizedCopy.googleReviewLabel
    || getLocale('en').reviewCarousel.googleReviewLabel;
  const listRef = useRef(null);
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const scrollPosRef = useRef(0);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const dragRef = useRef({ active: false, pointerId: null, startX: 0, startScrollLeft: 0 });

  const hasLoop = normalizedReviews.length > 1;

  const renderedReviews = useMemo(
    () =>
      hasLoop
        ? [
            ...normalizedReviews.map((item) => ({ ...item, copy: 'a', isClone: false })),
            ...normalizedReviews.map((item) => ({ ...item, copy: 'b', isClone: true })),
          ]
        : normalizedReviews.map((item) => ({ ...item, copy: 'a', isClone: false })),
    [normalizedReviews, hasLoop]
  );

  const getLoopWidth = useCallback(() => loopWidthRef.current, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !hasLoop) {
      loopWidthRef.current = 0;
      return;
    }

    const updateLoopWidth = () => {
      const firstClone = track.querySelector('[data-copy="b"]');
      loopWidthRef.current = firstClone
        ? firstClone.offsetLeft - track.offsetLeft
        : track.scrollWidth / 2;
    };

    updateLoopWidth();
    const resizeObserver = new ResizeObserver(updateLoopWidth);
    resizeObserver.observe(track);

    return () => resizeObserver.disconnect();
  }, [hasLoop, renderedReviews]);

  const normalizeScrollLeft = useCallback(
    (list) => {
      if (!list || !hasLoop) return;
      const loopWidth = getLoopWidth();
      if (loopWidth <= 0) return;

      if (list.scrollLeft >= loopWidth) {
        isProgrammaticScrollRef.current = true;
        list.scrollLeft -= loopWidth;
        scrollPosRef.current = list.scrollLeft;
      } else if (list.scrollLeft < 0) {
        isProgrammaticScrollRef.current = true;
        list.scrollLeft += loopWidth;
        scrollPosRef.current = list.scrollLeft;
      }
    },
    [getLoopWidth, hasLoop]
  );

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const pauseAutoScroll = useCallback(
    (holdIndefinitely = false) => {
      clearResumeTimer();
      pausedRef.current = true;
      const list = listRef.current;
      if (list) scrollPosRef.current = list.scrollLeft;

      if (!holdIndefinitely) {
        resumeTimerRef.current = window.setTimeout(() => {
          const currentList = listRef.current;
          if (currentList) {
            normalizeScrollLeft(currentList);
            scrollPosRef.current = currentList.scrollLeft;
          }
          lastTimeRef.current = 0;
          pausedRef.current = false;
        }, resumeDelay);
      }
    },
    [clearResumeTimer, normalizeScrollLeft, resumeDelay]
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list || !hasLoop) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    scrollPosRef.current = list.scrollLeft;

    let isVisible = false;

    const tick = (now) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;

      const loopWidth = getLoopWidth();
      if (!pausedRef.current && !dragRef.current.active && loopWidth > 0) {
        scrollPosRef.current += autoScrollSpeed * dt;
        if (scrollPosRef.current >= loopWidth) {
          scrollPosRef.current %= loopWidth;
        }
        isProgrammaticScrollRef.current = true;
        list.scrollLeft = scrollPosRef.current;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    const stopAnimation = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = 0;
    };

    const startAnimation = () => {
      if (rafRef.current === null && isVisible && !document.hidden) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    const intersectionObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            startAnimation();
          } else {
            stopAnimation();
          }
        });

    if (intersectionObserver) {
      intersectionObserver.observe(list);
    } else {
      isVisible = true;
      startAnimation();
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopAnimation();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearResumeTimer();
    };
  }, [autoScrollSpeed, clearResumeTimer, getLoopWidth, hasLoop]);

  const handlePointerDown = (event) => {
    const list = listRef.current;
    if (!list) return;

    pauseAutoScroll(true);

    if (event.pointerType === 'mouse' && event.button === 0) {
      dragRef.current = {
        active: true,
        pointerId: event.pointerId,
        startX: event.clientX,
        startScrollLeft: list.scrollLeft,
      };
      list.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const list = listRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId || !list) return;

    const dx = event.clientX - drag.startX;
    isProgrammaticScrollRef.current = true;
    list.scrollLeft = drag.startScrollLeft - dx;
    normalizeScrollLeft(list);
    scrollPosRef.current = list.scrollLeft;
  };

  const handlePointerEnd = (event) => {
    const list = listRef.current;
    const drag = dragRef.current;

    if (drag.active && drag.pointerId === event.pointerId && list?.hasPointerCapture?.(event.pointerId)) {
      list.releasePointerCapture(event.pointerId);
    }

    dragRef.current = { active: false, pointerId: null, startX: 0, startScrollLeft: 0 };
    pauseAutoScroll(false);
  };

  const handleScroll = () => {
    const list = listRef.current;
    if (!list) return;

    if (isProgrammaticScrollRef.current) {
      isProgrammaticScrollRef.current = false;
      return;
    }

    normalizeScrollLeft(list);
    scrollPosRef.current = list.scrollLeft;
    pauseAutoScroll(false);
  };

  const handleWheel = () => {
    pauseAutoScroll(false);
  };

  return (
    <section className={`reviews ${className}`.trim()}>
      <div className="reviews__inner">
        <div className="reviews__header">
          <div className="reviews__stars" role="img" aria-label={resolvedRatingLabel}>
            {STARS.map((index) => (
              <StarIcon key={index} />
            ))}
          </div>

          <h2 className="reviews__title">{resolvedTitle}</h2>
        </div>

        <div
          ref={listRef}
          className="reviews__list"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onTouchStart={() => pauseAutoScroll(true)}
          onTouchEnd={() => pauseAutoScroll(false)}
          onTouchCancel={() => pauseAutoScroll(false)}
          onWheel={handleWheel}
          onScroll={handleScroll}
        >
          <div ref={trackRef} className="reviews__track">
            {renderedReviews.map((item) => (
              <article
                key={`${item.copy}-${item.id}`}
                className="reviews__item"
                data-copy={item.copy}
                aria-hidden={item.isClone ? 'true' : undefined}
              >
                <div className="reviews__top">
                  {item.avatarSrc && (
                    <span className="reviews__avatar-box">
                      <Image
                        src={item.avatarSrc}
                        alt={item.avatarAlt || item.author}
                        version="avatar"
                        ratio="1:1"
                        radius="full"
                        size="sm"
                        shadow="none"
                      />
                    </span>
                  )}

                  <ListRow
                    className="reviews__row"
                    title={item.author}
                    description={`“${item.quote}”`}
                    padding="none"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {googleReviewUrl && (
          <div className="reviews__footer-cta">
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="reviews__cta-link"
            >
              {resolvedGoogleReviewLabel}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default ReviewCarousel;